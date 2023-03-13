import { GraphQLOutputType } from 'graphql';
import { ZodRawShape } from 'zod';

import prisma from '@libs/db/prisma';
import { PrismaModels, PrismaModel, Document } from '@libs/db/types';

import { ApiPostFunction, GraphQLRequest, Options } from './GraphQLRequest';

export class GraphQLCreateRequest<
  T extends PrismaModels,
  A extends ZodRawShape,
  C extends Parameters<PrismaModel<T>['create']>['0']['data'],
> extends GraphQLRequest<Document<T>, A, C> {
  constructor(
    config: { model: T; type: GraphQLOutputType; args: A } & Options<A, C>,
    post?: ApiPostFunction<Document<T>, C>,
  ) {
    const { model, type, args, ...options } = config;

    async function resolve(args: C) {
      const doc = await (prisma[model] as any).create({ data: args });
      return doc;
    }

    super(
      {
        model,
        type,
        args: args,
        resolve,
        ...options,
      },
      post,
    );

    this.model = model;
  }
}
