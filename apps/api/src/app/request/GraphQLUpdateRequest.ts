import { GraphQLOutputType } from 'graphql';
import { ZodRawShape, infer as ZodInfer, ZodObject } from 'zod';

import prisma from '@libs/db/prisma';
import { FindQuery, PrismaModels, UpdateQuery, Document } from '@libs/db/types';
import { objectIdArg } from '@utils/reg';

import { DOCUMENT_NOT_FOUND_ERROR } from './GraphQLGetRequest';
import {
  ApiPostFunction,
  GraphQLRequest,
  MaybePromise,
  Options,
  UploadType,
} from './GraphQLRequest';
import { LocalRequest } from './helpers/auth';

type UpdateArgs<A extends ZodRawShape> = {
  id: typeof objectIdArg;
} & A;

export class GraphQLUpdateRequest<
  T extends PrismaModels,
  C extends UpdateQuery<T>,
  A extends ZodRawShape = never,
  U extends Record<string, UploadType> = never,
> extends GraphQLRequest<Document<T>, UpdateArgs<A>, U, never> {
  model: T;

  constructor(
    config: {
      model: T;
      type: GraphQLOutputType;
      args?: A;
      query?: (
        args: ZodInfer<ZodObject<UpdateArgs<A>>>,
        request: LocalRequest,
      ) => MaybePromise<FindQuery<T>>;
      pre?: (
        args: ZodInfer<ZodObject<UpdateArgs<A>>>,
        request: LocalRequest,
        doc: Document<T>,
      ) => MaybePromise<C>;
    } & Omit<Options<UpdateArgs<A>, U>, 'pre'>,
    post?: ApiPostFunction<Document<T>, UpdateArgs<A>>,
  ) {
    const { model, type, args, query, pre, ...options } = config;

    async function resolve(
      args: ZodInfer<ZodObject<UpdateArgs<A>>>,
      request: LocalRequest,
    ) {
      // eslint-disable-next-line prefer-const
      let { id, ...data } = args;

      let queryObject = { id } as FindQuery<T>;

      if (query) {
        queryObject = await query(args, request);
      }

      const dm = prisma[model] as any;

      const doc = await dm.findFirst({ where: queryObject });

      if (!doc) throw DOCUMENT_NOT_FOUND_ERROR;

      if (pre) {
        const { id: _id, ...values } = await pre(args, request, doc);
        data = values as any;
      }

      return dm.update({
        where: { id },
        data,
      });
    }

    super(
      {
        model,
        type,
        args: {
          id: objectIdArg,
          ...((args || {}) as A),
        },
        resolve,
        ...options,
      },
      post,
    );

    this.model = model;
  }
}
