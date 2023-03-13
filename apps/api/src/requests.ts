import fs from 'fs';
import {
  GraphQLBoolean,
  GraphQLEnumType,
  GraphQLFloat,
  GraphQLID,
  GraphQLInt,
  GraphQLList,
  GraphQLNonNull,
  GraphQLObjectType,
  GraphQLString,
  GraphQLType,
  GraphQLField,
  GraphQLInputObjectType,
  GraphQLInputType,
} from 'graphql';
import path from 'path';
import prettier from 'prettier';

import schema from '@config/graphql';
import readCodeFiles from '@utils/readCodeFiles';

function getVariableName(type: GraphQLInputType): string {
  if (type instanceof GraphQLNonNull || type instanceof GraphQLList) {
    return getVariableName(type.ofType);
  }
  if (type instanceof GraphQLInputObjectType) return type.name;
  if (type === GraphQLID) return 'ID';
  if (type === GraphQLFloat) return 'Float';

  return '';
}

function createFile(module: string, p: string, content: string) {
  const libPath = path.join(__dirname, '../../../libs/requests/src/lib');

  const exist = fs.existsSync(path.join(libPath, module));

  if (!exist) {
    fs.mkdirSync(path.join(path.join(libPath, module)));
  }

  fs.writeFileSync(
    path.join(libPath, module, p),
    prettier.format(content, {
      parser: 'typescript',
      singleQuote: true,
      trailingComma: 'all',
      arrowParens: 'always',
      endOfLine: 'lf',
      printWidth: 80,
    }),
  );
}

function graphqlToZod(
  type: GraphQLType,
  onObject?: (type: GraphQLObjectType | GraphQLInputObjectType) => void,
  variables = false,
  optional = false,
  parent = [] as string[],
): string {
  function handleResult(
    child: string,
    wrapper?: { start: string; end: string },
  ) {
    let str = child;
    if (!child) return '';

    if (wrapper) str = `${wrapper.start}${child}${wrapper.end}`;
    if (optional) str = `${str}.optional()`;

    return str;
  }

  if (type === GraphQLString || type === GraphQLID)
    return handleResult('z.string()');

  if (type === GraphQLInt || type === GraphQLFloat)
    return handleResult('z.number()');
  if (type === GraphQLBoolean) return handleResult('z.boolean()');

  if (type instanceof GraphQLEnumType)
    return handleResult(
      `z.enum([${type
        .getValues()
        .map((value) => `"${value.value}"`)
        .join(',')}])`,
    );

  if (type instanceof GraphQLList)
    return handleResult(
      graphqlToZod(type.ofType, onObject, variables, false, parent),
      { start: variables ? 'z.array(' : '[', end: variables ? ')' : ']' },
    );

  if (type instanceof GraphQLNonNull)
    return graphqlToZod(type.ofType, onObject, variables, false, parent);

  if (
    type instanceof GraphQLObjectType ||
    type instanceof GraphQLInputObjectType
  ) {
    if (onObject) {
      const module = getTypeModule(type);
      if (module) {
        onObject(type);
        return `${typeNameFormat(type.name)}_FRAGMENT`;
      }
    }

    if (parent.some((t) => t === type.name)) {
      return '';
    }

    const start = variables ? 'z.object({' : '{';
    const end = variables ? '})' : '}';

    return handleResult(
      Object.entries(type.getFields())
        .map(([field, child]) => {
          const value = graphqlToZod(
            child.type,
            onObject,
            variables,
            optional,
            [...parent, type.name],
          );
          if (!value) return '';
          return `${field}: ${value}`;
        })
        .filter(Boolean)
        .join(','),
      { start, end },
    );
  }

  throw new Error(`Unhandled graphql type ${type.toString()}`);
}

function typeNameFormat(name: string) {
  return name
    .split(/(?=[A-Z])/)
    .map((s) => s.toUpperCase())
    .join('_');
}

function pushImport(module: string, type: string, imports: string[][]) {
  if (!module) return;
  const i = imports.findIndex(([m]) => m === module);

  if (i === -1) imports.push([module, type]);
  else if (!imports[i].some((t) => t === type)) {
    imports[i].push(type);
  }
}

const modules = fs.readdirSync(path.join(__dirname, './app/modules'));

const config = schema().toConfig();

const typeMap = modules.map((module) => ({
  module,
  types: readCodeFiles(path.join(__dirname, './app/modules', module), 'type'),
}));

function createTypeFile(module: string) {
  const moduleTypes = typeMap.find((t) => t.module === module);
  const types = Object.entries<GraphQLObjectType>(moduleTypes?.types).filter(
    ([_key, v]) => v instanceof GraphQLObjectType,
  );

  if (types.length) {
    const fragments = types.map(([_key, type]) => {
      const fragmentName = typeNameFormat(type.name);

      return `
          export const ${fragmentName}_FRAGMENT = new Fragment(
              '${type.name}',${graphqlToZod(type)}); 

          export type ${
            type.name
          } = FragmentType<typeof ${fragmentName}_FRAGMENT>;`;
    });

    const file = `
        import {z} from 'zod';
        import { Fragment, FragmentType } from '@libs/graphql';

        ${fragments.join('\n\n')}
`;

    createFile(module, 'types.ts', file);
  }
}

function getTypeModule(type: GraphQLType) {
  return typeMap.find((t) =>
    Object.entries(t.types).find(([_k, t]) => t === type),
  )?.module as string;
}

function createDocumentsFile(module: string) {
  const imports = [] as string[][];

  const queries = readCodeFiles(
    path.join(__dirname, './app/modules', module),
    'query',
  );

  const mutations = readCodeFiles(
    path.join(__dirname, './app/modules', module),
    'mutation',
  );

  const types = [] as ['query' | 'mutation', GraphQLField<any, any, any>][];

  if (queries) {
    types.push(
      ...Object.entries(queries).map(([key]) => {
        const type = config.query?.getFields()[key];
        return ['query', type] as ['query', GraphQLField<any, any, any>];
      }),
    );
  }

  if (mutations) {
    types.push(
      ...Object.entries(mutations).map(([key]) => {
        const type = config.mutation?.getFields()[key];
        return ['mutation', type] as ['mutation', GraphQLField<any, any, any>];
      }),
    );
  }

  if (types.length) {
    const documents = types.map(([operationType, type]) => {
      if (!type) return '';
      if (type.type instanceof GraphQLObjectType) {
        pushImport(
          getTypeModule(type.type),
          typeNameFormat(type.type.name),
          imports,
        );
      }

      return `export const ${typeNameFormat(
        type.name,
      )}_${operationType.toUpperCase()} = new Document({
        operationName: '${type?.name}',
        schema: ${graphqlToZod(type.type, (type) => {
          const typeModule = getTypeModule(type);
          const name = typeNameFormat(type.name);
          pushImport(typeModule, name, imports);

          return name;
        })},
        operationType: '${operationType}',
        variables: {
            ${type.args.map((arg) => {
              const name = getVariableName(arg.type);
              const type = graphqlToZod(arg.type, undefined, true, true);

              return `${arg.name}: {type: ${type} ${
                name ? `,name: '${name}'` : ''
              } }`;
            })}
        },
      });`;
    });

    const file = `import { Document } from '@libs/graphql';
    import {z} from 'zod';

   ${imports
     .map(
       ([m, ...name]) =>
         `import {${name.map((m) => `${m}_FRAGMENT`).join(',')}} from "${
           m === module ? '.' : `../${m}`
         }/types"`,
     )
     .join('\n')}
        
    ${documents.join('\n\n')}
    `;

    createFile(module, 'documents.ts', file);
  }
}

modules.forEach((module) => {
  createTypeFile(module);
  createDocumentsFile(module);
});
