import {
  GraphQLInt,
  GraphQLList,
  GraphQLObjectType,
  GraphQLOutputType,
} from 'graphql';
import zod, { ZodRawShape, infer as ZodInfer, ZodObject } from 'zod';

import prisma from '@libs/db/prisma';
import { FindQuery, PrismaModels, Document, PrismaModel } from '@libs/db/types';

import { ApiPostFunction, GraphQLRequest, Options } from './GraphQLRequest';

type ListReturnType<T extends PrismaModels> = {
  count: number;
  data: Document<T>[];
  offset: number;
  limit: number;
};

const listArgs = {
  offset: zod.number().int().optional(),
  limit: zod.number().int().optional(),
  sort: zod.string().optional(),
  order: zod.enum(['asc', 'desc']).optional(),
};

export class GraphQLListRequest<
  T extends PrismaModels,
  C extends ZodInfer<ZodObject<typeof listArgs>> & FindQuery<T>,
  A extends ZodRawShape = typeof listArgs,
> extends GraphQLRequest<ListReturnType<T>, typeof listArgs & A, C> {
  model: T;

  constructor(
    config: { model: T; type: GraphQLOutputType; args?: A } & Options<
      typeof listArgs & A,
      C
    >,
    post?: ApiPostFunction<ListReturnType<T>, C>,
  ) {
    const { model, type: unitType, args = {}, ...options } = config;

    async function resolve(args: C) {
      const { offset = 0, limit = -1, sort: sortArgs, order, ...rest } = args;

      const sort = sortArgs
        ? { [sortArgs]: order || 'desc' }
        : { updatedAt: 'desc' };

      const query = {
        where: rest,
        skip: offset,
        orderBy: sort,
      } as NonNullable<Parameters<PrismaModel<PrismaModels>['findMany']>['0']>;

      if (limit > 0) {
        query.take = limit;
      }

      const [data, count] = await prisma.$transaction([
        (prisma[model] as any).findMany(query),
        (prisma[model] as any).count({ where: rest }),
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

    super(
      {
        model,
        args: { ...listArgs, ...args } as any,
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
