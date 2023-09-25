import {
  GraphQLInt,
  GraphQLList,
  GraphQLObjectType,
  GraphQLOutputType,
} from 'graphql';
import { upperFirst } from 'lodash';
import { ZodRawShape, infer as ZodInfer, ZodObject, z } from 'zod';
import { Prisma } from '@prisma/client';

import prisma from '@libs/db/prisma';
import { FindQuery, PrismaModels, Document, PrismaModel } from '@libs/db/types';
import { TuplifyUnion } from '@libs/graphql';

import { ApiPostFunction, GraphQLRequest, Options } from './GraphQLRequest';

type ListReturnType<T extends PrismaModels> = {
  count: number;
  data: Document<T>[];
  offset: number;
  limit: number;
};

type IsStringInput<T extends any[]> = T extends [infer R, ...infer P]
  ? R extends Prisma.StringFilter<any>
    ? true
    : IsStringInput<P>
  : never;

type SearchKeys<T extends PrismaModels> = NonNullable<
  {
    [K in keyof FindQuery<T>]: [
      IsStringInput<TuplifyUnion<FindQuery<T>[K]>>,
    ] extends [never]
      ? never
      : K;
  }[keyof FindQuery<T>]
>;

const listArgs = {
  offset: z.number().int().optional(),
  limit: z.number().int().optional(),
  sort: z.string().optional(),
  order: z.enum(['asc', 'desc']).optional(),
  search: z.string().optional(),
};

export class GraphQLListRequest<
  T extends PrismaModels,
  A extends ZodRawShape,
  C extends ZodInfer<ZodObject<typeof listArgs>> & FindQuery<T>,
> extends GraphQLRequest<ListReturnType<T>, typeof listArgs & A, never, C> {
  model: T;

  constructor(
    config: {
      model: T;
      type: GraphQLOutputType;
      args?: A;
      searchKeys?: SearchKeys<T>[];
    } & Options<typeof listArgs & A, never, C>,
    post?: ApiPostFunction<ListReturnType<T>, C>,
  ) {
    const {
      model,
      type: unitType,
      args = {},
      searchKeys: searchKeysArgs,
      ...options
    } = config;

    const searchKeys =
      searchKeysArgs ||
      Prisma.dmmf.datamodel.models
        .find((m) => m.name === upperFirst(model))
        ?.fields.some((k) => k.name === 'name' && k.type === 'String')
        ? ['name']
        : [];

    async function resolve(args: C) {
      const {
        offset = 0,
        limit = -1,
        sort: sortArgs,
        order,
        search,
        ...rest
      } = args;

      const sort = sortArgs
        ? { [sortArgs]: order || 'desc' }
        : { updatedAt: 'desc' };

      let OR: any[] = rest.OR || [];

      if (search && searchKeys.length) {
        OR = [
          ...OR,
          ...searchKeys.map((key) => {
            return { [key]: { contains: search, mode: 'insensitive' } };
          }),
        ];
      }

      const where = {
        ...rest,
        OR: OR.length ? OR : undefined,
      };

      const query = {
        where,
        skip: offset,
        orderBy: sort /* { id: 'asc' } */,
      } as NonNullable<Parameters<PrismaModel<PrismaModels>['findMany']>['0']>;

      if (limit > 0) {
        query.take = limit;
      }

      const [data, count] = await prisma.$transaction([
        (prisma[model] as any).findMany(query),
        (prisma[model] as any).count({ where }),
      ]);

      return {
        count,
        data,
        offset,
        limit,
      };
    }

    let type = GraphQLListRequest.TYPES[`${unitType}List`];
    if (!type) {
      type = new GraphQLObjectType({
        name: `${unitType}List`,
        fields: () => ({
          count: { type: GraphQLInt },
          offset: { type: GraphQLInt },
          data: { type: new GraphQLList(unitType) },
          limit: { type: GraphQLInt },
        }),
      });
      GraphQLListRequest.TYPES[`${unitType}List`] = type;
    }

    const searchArgs = { ...listArgs };
    if (!searchKeys.length) {
      delete (searchArgs as any).search;
    }

    super(
      {
        model,
        args: { ...searchArgs, ...args } as any,
        type,
        ...options,
        resolve,
      },
      post,
    );

    this.model = model;
  }

  static TYPES: { [key: string]: GraphQLObjectType<unknown, unknown> } = {};
}
