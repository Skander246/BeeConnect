import {
  FieldNode,
  FragmentDefinitionNode,
  GraphQLList,
  GraphQLNonNull,
  GraphQLObjectType,
  GraphQLResolveInfo,
  GraphQLType,
  Kind,
  SelectionSetNode,
} from 'graphql';
import { ObjMap } from 'graphql/jsutils/ObjMap';
import { upperFirst, lowerFirst } from 'lodash';

import typeMap from '@config/graphqlTypeMap';
import prisma from '@libs/db/prisma';
import { Prisma } from '@prisma/client';

import { LocalRequest } from './auth';

const models = Object.fromEntries(
  Prisma.dmmf.datamodel.models.map((m) => [m.name, m]),
);

const keys = Object.keys(typeMap);

function extractType(type: GraphQLType): GraphQLType {
  if (type instanceof GraphQLList) {
    return extractType(type.ofType);
  }

  if (type instanceof GraphQLNonNull) {
    return extractType(type.ofType);
  }

  return type;
}

function getModelFromName(name: string) {
  return models[name];
}

function getNextFromType(type: GraphQLType) {
  const key = keys.find((key) => typeMap[key].some((t) => t === type));
  if (!key) return;

  return getModelFromName(upperFirst(key));
}

function mapSelectionSet(
  selectionSet: SelectionSetNode,
  fragments: ObjMap<FragmentDefinitionNode>,
  callback: (node: FieldNode) => void,
) {
  for (let i = 0; i < selectionSet.selections.length; i += 1) {
    const node = selectionSet.selections[i];

    if (node.kind === Kind.FRAGMENT_SPREAD) {
      if (fragments[node.name.value]?.selectionSet) {
        mapSelectionSet(
          fragments[node.name.value].selectionSet,
          fragments,
          callback,
        );
      }

      continue;
    }

    if (node.kind !== Kind.FIELD) continue;

    callback(node);
  }
}

function getInclude(type: GraphQLType, field: Prisma.DMMF.Field) {
  const key = getNextFromType(type)?.name;

  if (!key || field.type === key) return null;

  const model = getModelFromName(field.type);
  const nextField = model?.fields.find((f) => f.type === key);

  if (!nextField) return null;

  return { [nextField.name]: true };
}

function replaceWithInclude(
  data: any,
  include: Record<string, boolean> | null,
) {
  if (!include || !data) return data;

  const keys = Object.keys(include);

  if (keys.length === 0) return data;

  return data[keys[0]];
}

function getCorrespondingField(field: Prisma.DMMF.Field) {
  const correspondingModel = getModelFromName(field.type);
  return correspondingModel?.fields.find(
    (f) => f.kind === 'object' && f.relationName === field.relationName,
  );
}

function getFieldKey(field?: Prisma.DMMF.Field, reversed = false): string {
  const key = reversed ? 'relationToFields' : 'relationFromFields';
  const correspondingKey = reversed ? 'relationFromFields' : 'relationToFields';

  if (field?.kind !== 'object') return '';
  if (field[key]?.[0]) return field[key]?.[0];

  const correspondingField = getCorrespondingField(field);

  if (
    !correspondingField ||
    !correspondingField[correspondingKey] ||
    !correspondingField[correspondingKey]?.[0]
  )
    throw new Error(`Invalid relation at field ${field.name}`);

  return correspondingField[correspondingKey]?.[0];
}

function extractInfo(
  data: any,
  key: string,
  callback: (value: any, parent: any) => void,
): any {
  if (!data || typeof data !== 'object') return null;

  if (Array.isArray(data)) {
    data.forEach((item) => extractInfo(item, key, callback));
    return;
  }

  if (data[key] !== null && data[key] !== undefined) {
    callback(data[key], data);
  }
}

async function queryData(
  data: number | number[],
  type: string,
  key: string,
  include: Record<string, boolean> | null,
): Promise<any[]> {
  const qm = (prisma as any)[lowerFirst(type)];

  const query: any = { where: { [key]: { in: data } } };

  if (include) {
    query.include = include;
  }

  return qm.findMany(query);
}

/// mutate data and replace ids with corresponding documents
export async function matchResult(
  data: any,
  type: GraphQLType,
  selectionSet: SelectionSetNode,
  fragments: ObjMap<FragmentDefinitionNode>,
) {
  if (!(type instanceof GraphQLObjectType)) return;

  const model = getNextFromType(type);

  const jobs = [] as {
    children: any[];
    name: string;
    nodeType: GraphQLType;
    field?: Prisma.DMMF.Field;
    selectionSet: SelectionSetNode;
  }[];

  mapSelectionSet(selectionSet, fragments, (node) => {
    if (node.selectionSet) {
      const name = node.name.value;

      const field = model?.fields.find((f) => f.name === name);
      const nodeType = extractType(type.getFields()[name].type);

      const children = [] as any[];

      const key = getFieldKey(field);

      extractInfo(data, key || name, (value) => {
        children.push(value);
      });

      jobs.push({
        children,
        name,
        nodeType,
        field,
        selectionSet: node.selectionSet,
      });
    }
  });

  await Promise.all(
    jobs.map(async ({ field, children, name, nodeType, selectionSet }) => {
      let next = children;

      if (field?.kind === 'object') {
        const key = getFieldKey(field);
        const correspondingKey = getFieldKey(field, true);
        const innerType = extractType(nodeType);
        const include = getInclude(innerType, field);

        const docs = await queryData(
          children,
          field.type,
          correspondingKey,
          include,
        );

        extractInfo(data, key, (value, parent) => {
          parent[name] = field.isList
            ? docs
                .filter((f) => f[correspondingKey] === value)
                .map((f) => replaceWithInclude(f, include))
            : replaceWithInclude(
                docs.find((f) => f[correspondingKey] === value),
                include,
              );
        });

        next = docs.map((d) => replaceWithInclude(d, include));
      }

      await matchResult(next, nodeType, selectionSet, fragments);
    }),
  );
}

export function Populate() {
  return function (_target: any, _propertyKey: string, descriptor: any) {
    const fn = descriptor.value;
    descriptor.value = async function (...args: any[]) {
      const info = this.operation === 'Subscription' ? args[3] : args[2];
      const result = await fn.call(this, ...args);

      if (this.options.autoPopulate !== false) {
        const selectionSet = info.fieldNodes.find(
          (node: FieldNode) => node.name.value === info.fieldName,
        )?.selectionSet;

        if (selectionSet) {
          await matchResult(
            result,
            extractType(info.returnType),
            selectionSet,
            info.fragments,
          );
        }
      }

      return result;
    };
  };
}
