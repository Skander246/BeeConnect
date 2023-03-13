import { GraphQLOutputType } from 'graphql';
import { ZodRawShape, infer as ZodInfer, ZodObject } from 'zod';

import prisma from '@libs/db/prisma';
import { FindQuery, PrismaModels, UpdateQuery, Document } from '@libs/db/types';
import { Prisma } from '@prisma/client';
import { UserInputError } from '@utils/errors';
import { objectIdArg } from '@utils/reg';

import {
  ApiPostFunction,
  GraphQLRequest,
  MaybePromise,
  Options,
} from './GraphQLRequest';
import { LocalRequest } from './helpers/auth';

type UpdateArgs<A extends ZodRawShape> = {
  id: typeof objectIdArg;
} & A;

export class GraphQLUpdateRequest<
  T extends PrismaModels,
  A extends ZodRawShape,
  C extends Omit<UpdateQuery<T>, 'id'> & { id?: any },
> extends GraphQLRequest<Document<T>, UpdateArgs<A>, never> {
  model: T;

  constructor(
    config: {
      model: T;
      type: GraphQLOutputType;
      args: A;
      query?: (
        args: ZodInfer<ZodObject<UpdateArgs<A>>>,
        request: LocalRequest,
      ) => MaybePromise<
        Omit<FindQuery<T>, 'id'> & {
          id: string | number | Prisma.IntFilter;
        }
      >;
      pre?: (
        args: ZodInfer<ZodObject<UpdateArgs<A>>>,
        request: LocalRequest,
        doc: Document<T>,
      ) => MaybePromise<C>;
    } & Omit<Options<UpdateArgs<A>>, 'pre'>,
    post?: ApiPostFunction<Document<T>, UpdateArgs<A>>,
  ) {
    const { model, type, args, query, pre, ...options } = config;

    async function resolve(
      args: ZodInfer<ZodObject<UpdateArgs<A>>>,
      request: LocalRequest,
    ) {
      // eslint-disable-next-line prefer-const
      let { id, ...data } = args as any;

      let queryObject = { id: Number(id) } as Omit<FindQuery<T>, 'id'> & {
        id: string | number | Prisma.IntFilter;
      };

      if (query) {
        queryObject = await query(args, request);
        if (typeof queryObject.id === 'string') {
          queryObject.id = Number(queryObject.id);
        }
      }

      const dm = prisma[model] as any;

      const doc = await dm.findFirst({ where: queryObject });

      if (!doc) throw new UserInputError('Document not found');

      if (pre) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { id, ...values } = await pre(args, request, doc);
        data = values as any;
      }

      return dm.update({
        where: { id: Number(id) },
        data,
      });
    }

    super(
      {
        model,
        type,
        args: {
          id: objectIdArg,
          ...args,
        },
        resolve,
        ...options,
      },
      post,
    );

    this.model = model;
  }
}
