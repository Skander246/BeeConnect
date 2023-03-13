import { GraphQLOutputType } from 'graphql';

import prisma from '@libs/db/prisma';
import { PrismaModels, FindQuery, Document } from '@libs/db/types';
import { Prisma } from '@prisma/client';
import { UserInputError } from '@utils/errors';
import { objectIdArg } from '@utils/reg';

import { ApiPostFunction, GraphQLRequest, Options } from './GraphQLRequest';

const args = { id: objectIdArg };

export class GraphQLGetRequest<
  T extends PrismaModels,
  C extends Omit<FindQuery<T>, 'id'> & {
    id: string | number | Prisma.IntFilter;
  },
> extends GraphQLRequest<Document<T>, typeof args, C> {
  constructor(
    config: { model: T; type: GraphQLOutputType } & Options<typeof args, C>,
    post?: ApiPostFunction<Document<T>, C>,
  ) {
    const { model, type, ...options } = config;

    async function resolve({ id, ...args }: C) {
      const doc = await (prisma[model] as any).findFirst({
        where: { id: Number(id), ...args },
      });
      if (!doc) throw new UserInputError('Le document est introuvable');
      return doc;
    }

    super({ model, type, args, resolve, ...options }, post);
  }
}
