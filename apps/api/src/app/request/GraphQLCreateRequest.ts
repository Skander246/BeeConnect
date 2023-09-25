import { GraphQLOutputType } from 'graphql';
import { ZodRawShape } from 'zod';

import prisma from '@libs/db/prisma';
import { PrismaModels, PrismaModel, Document } from '@libs/db/types';

import {
  ApiPostFunction,
  GraphQLRequest,
  Options,
  UploadType,
} from './GraphQLRequest';

export class GraphQLCreateRequest<
  T extends PrismaModels,
  C extends Parameters<PrismaModel<T>['create']>['0']['data'],
  A extends ZodRawShape = never,
  U extends Record<string, UploadType> = never,
> extends GraphQLRequest<Document<T>, A, U, C> {
  constructor(
    config: { model: T; type: GraphQLOutputType; args: A } & Options<A, U, C>,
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
