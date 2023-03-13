import { GraphQLOutputType, GraphQLString } from 'graphql';
import zod from 'zod';

import prisma from '@libs/db/prisma';
import { FindQuery, PrismaModels } from '@libs/db/types';
import { UserInputError } from '@utils/errors';
import { objectIdArg } from '@utils/reg';

import { ApiPostFunction, GraphQLRequest, Options } from './GraphQLRequest';

const args = {
  id: objectIdArg.optional(),
  ids: zod.array(objectIdArg).optional(),
};

export class GraphQLDeleteRequest<
  T extends PrismaModels,
  C extends { id?: string; ids?: string[] } & Omit<FindQuery<T>, 'id'>,
> extends GraphQLRequest<string, typeof args, C> {
  constructor(
    config: { model: T; type?: GraphQLOutputType } & Options<typeof args, C>,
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
        const notFoundIndex = data.findIndex(
          (i) => !docs.some((doc: { id: number }) => i === doc.id),
        );
        if (notFoundIndex !== -1)
          throw new UserInputError(
            `Le document ${data[notFoundIndex]} est introuvable`,
          );
      }
      await model.deleteMany({ where: { id: { in: data } } });
      return 'deleted';
    }

    super(
      { model: name, type: type || GraphQLString, args, resolve, ...options },
      post,
    );
  }
}
