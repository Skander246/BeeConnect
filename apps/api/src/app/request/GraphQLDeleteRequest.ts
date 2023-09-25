import { GraphQLOutputType, GraphQLString } from 'graphql';
import zod from 'zod';

import prisma from '@libs/db/prisma';
import { FindQuery, PrismaModels } from '@libs/db/types';
import { UserInputError } from '@utils/errors';
import { objectIdArg } from '@utils/reg';

import { DOCUMENT_NOT_FOUND_ERROR } from './GraphQLGetRequest';
import { ApiPostFunction, GraphQLRequest, Options } from './GraphQLRequest';

export const deleteArgs = {
  id: objectIdArg.optional(),
  ids: zod.array(objectIdArg).optional(),
};

export class GraphQLDeleteRequest<
  T extends PrismaModels,
  C extends { id?: number; ids?: number[] } & Omit<FindQuery<T>, 'id'>,
> extends GraphQLRequest<string, typeof deleteArgs, never, C> {
  constructor(
    config: { model: T; type?: GraphQLOutputType } & Options<
      typeof deleteArgs,
      never,
      C
    >,
    post?: ApiPostFunction<string, C>,
  ) {
    const { model: name, type, ...options } = config;

    async function resolve(args: C) {
      const { id, ids, ...rest } = args;

      const data = [] as number[];

      if (id) data.push(Number(id));
      if (ids) data.push(...ids.map((id) => Number(id)));

      if (!data.length)
        throw new UserInputError(
          'Vous devez renseigner un ou des identifiant(s)',
        );

      const model = prisma[name] as any;

      const docs = await model.findMany({
        where: { id: { in: data }, ...rest },
      });

      if (docs.length !== data.length) {
        throw DOCUMENT_NOT_FOUND_ERROR;
      }

      await model.deleteMany({ where: { id: { in: data } } });

      return 'deleted';
    }

    super(
      {
        model: name,
        type: type || GraphQLString,
        args: deleteArgs,
        resolve,
        ...options,
      },
      post,
    );
  }
}
