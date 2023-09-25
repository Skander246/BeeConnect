import { GraphQLOutputType } from 'graphql';

import prisma from '@libs/db/prisma';
import { PrismaModels, FindQuery, Document } from '@libs/db/types';
import { UserInputError } from '@utils/errors';
import { objectIdArg } from '@utils/reg';

import { ApiPostFunction, GraphQLRequest, Options } from './GraphQLRequest';

export const DOCUMENT_NOT_FOUND_ERROR = new UserInputError(
  'DOCUMENT_NOT_FOUND',
);

const args = { id: objectIdArg };

export class GraphQLGetRequest<
  T extends PrismaModels,
  C extends FindQuery<T>,
> extends GraphQLRequest<Document<T>, typeof args, never, C> {
  constructor(
    config: { model: T; type: GraphQLOutputType } & Options<
      typeof args,
      never,
      C
    >,
    post?: ApiPostFunction<Document<T>, C>,
  ) {
    const { model, type, ...options } = config;

    async function resolve(query: C) {
      const doc = await (prisma[model] as any).findFirst({
        where: query,
      });
      if (!doc) throw DOCUMENT_NOT_FOUND_ERROR;
      return doc;
    }

    super(
      {
        model,
        type,
        args,
        resolve,
        ...options,
      },
      post,
    );
  }
}
