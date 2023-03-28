import { uniq } from 'lodash';
import {
  ZodType,
  ZodArray,
  ZodObject,
  ZodString,
  ZodBoolean,
  ZodEnum,
  ZodNumber,
  ZodOptional,
} from 'zod';

import { Fragment, SchemaConfig } from '../Fragment';

function getAllPaths(schema: SchemaConfig, parent = ''): string[] {
  if (schema instanceof Fragment) {
    return getAllPaths(schema.config, parent);
  }

  if (
    schema instanceof ZodString ||
    schema instanceof ZodBoolean ||
    schema instanceof ZodEnum ||
    schema instanceof ZodNumber
  ) {
    return parent ? [parent] : [];
  }

  if (schema instanceof ZodOptional) {
    return getAllPaths(schema._def.innerType, parent);
  }

  if (schema instanceof ZodArray) {
    return getAllPaths(schema.element, parent);
  }

  if (schema instanceof ZodObject) {
    return getAllPaths(schema.shape, parent);
  }

  if (schema instanceof ZodType) {
    throw new Error(`Unsupported type at ${parent}`);
  }

  if (Array.isArray(schema)) {
    return getAllPaths(schema[0], parent);
  }

  return uniq(
    Object.entries(schema)
      .map(([k, value]) => getAllPaths(value, parent ? `${parent}.${k}` : k))
      .flat()
      .filter(Boolean),
  );
}

function getNextPaths(paths: string[], ...keys: string[]) {
  return paths
    .map((p) => {
      const key = keys.find((k) => p.startsWith(`${k}.`));
      if (!key) return null;
      return p.replace(`${key}.`, '');
    })
    .filter(Boolean) as string[];
}

export default function getGQL(
  schema: SchemaConfig,
  onFragment: (f: {
    doc: string;
    fragment: Fragment<any>;
    paths: string[];
  }) => void,
  initialPaths: string[] = [],
) {
  function handleShape(
    shape: Record<string, SchemaConfig>,
    paths: string[] = [],
    parent: string,
  ) {
    if (paths.length === 0) return '';

    const content = Object.entries(shape)
      .map(([key, item]) => {
        if (!paths.some((p) => p === key || p.startsWith(`${key}.`))) return '';

        const nextPaths = getNextPaths(paths, key);

        return buildSchema(item, nextPaths, key);
      })
      .filter((a) => a.trim());

    return content.length ? `${parent} {${content.join(' ')}}` : '';
  }

  function buildSchema(
    schema: SchemaConfig,
    paths: string[] = [],
    parent = '',
  ): string {
    if (schema instanceof Fragment) {
      const { name, gql: doc } = schema.doc(paths);
      onFragment({ fragment: schema, doc, paths });
      return `${parent} {...${name}}`;
    }

    if (
      schema instanceof ZodString ||
      schema instanceof ZodBoolean ||
      schema instanceof ZodEnum ||
      schema instanceof ZodNumber
    ) {
      return parent;
    }

    if (schema instanceof ZodOptional) {
      return buildSchema(schema._def.innerType, paths, parent);
    }

    if (schema instanceof ZodArray) {
      return buildSchema(schema.element, paths, parent);
    }

    if (schema instanceof ZodObject) {
      return handleShape(schema.shape, paths, parent);
    }

    if (schema instanceof ZodType) {
      throw new Error(`Unsupported type at ${parent}`);
    }

    if (Array.isArray(schema)) {
      return buildSchema(schema[0], paths, parent);
    }

    return handleShape(schema, paths, parent);
  }

  const paths = initialPaths.length ? initialPaths : getAllPaths(schema);

  const doc = buildSchema(schema, paths);

  if (paths.length && !doc.trim()) {
    throw new Error(`Document cannot be empty`);
  }

  return doc;
}
