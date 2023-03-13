import {
  GraphQLList,
  GraphQLNonNull,
  GraphQLResolveInfo,
  GraphQLScalarType,
  GraphQLType,
  GraphQLInputType,
  GraphQLOutputType,
  GraphQLString,
  GraphQLBoolean,
  GraphQLInt,
  GraphQLInputObjectType,
  GraphQLID,
  GraphQLFloat,
} from 'graphql';
import { upperFirst } from 'lodash';
import {
  infer as ZodInfer,
  z,
  ZodArray,
  ZodBoolean,
  ZodEffects,
  ZodEnum,
  ZodNumber,
  ZodObject,
  ZodOptional,
  ZodRawShape,
  ZodString,
  ZodTypeAny,
} from 'zod';

import { Permission as PermissionType, ROLE } from '@libs/auth';
import { PrismaModels } from '@libs/db/types';
import { idReg } from '@utils/reg';

import { Auth, LocalRequest } from './helpers/auth';
import { DbError } from './helpers/dbError';
import { Populate } from './helpers/populate';
import { Post } from './helpers/post';
import { Pre } from './helpers/pre';
import { Validation } from './helpers/validation';

export type MaybePromise<T> = T | Promise<T>;

export type GraphQLToTs<T> = T extends GraphQLScalarType<infer R, unknown>
  ? R
  : T extends GraphQLList<infer R>
  ? GraphQLToTs<R>[]
  : any;

export type GraphQLArgsToTs<T extends Record<string, GraphQLType>> = {
  [K in keyof T]: T[K] extends GraphQLNonNull<infer R>
    ? GraphQLToTs<R>
    : GraphQLToTs<T[K]> | undefined;
};

export type GraphQLInputToTS<A extends Record<string, { type: GraphQLType }>> =
  GraphQLArgsToTs<{
    [K in keyof A]: A[K]['type'];
  }>;

export type ApiPostFunction<T, A> = (p: {
  result: T;
  args: A;
  request: LocalRequest;
  info: GraphQLResolveInfo;
}) => unknown;

export interface Options<A extends ZodRawShape, C = ZodInfer<ZodObject<A>>> {
  authorizationRoles: ROLE[];
  pre?: (args: ZodInfer<ZodObject<A>>, req: LocalRequest) => MaybePromise<C>;
  autoPopulate?: boolean;
  populateConditions?: () => Record<string, any>;
  access?: PermissionType[];
  module?: string;
}

export class GraphQLRequest<
  T,
  A extends ZodRawShape,
  C = ZodInfer<ZodObject<A>>,
> {
  private static INPUTS = {} as Record<string, GraphQLInputType>;

  type: GraphQLOutputType;
  args: Record<string, { type: GraphQLInputType }> | null = null;
  options: Options<A, C> = { authorizationRoles: [] };
  validation: ZodTypeAny | null = null;
  fn: (args: C, req: LocalRequest, info: GraphQLResolveInfo) => MaybePromise<T>;
  post?: ApiPostFunction<T, C>;

  /// Model is used to show db errors
  model?: PrismaModels;

  constructor(
    config: {
      model?: PrismaModels;
      type: GraphQLOutputType;
      args?: A;
      resolve: (
        args: C,
        req: LocalRequest,
        info: GraphQLResolveInfo,
      ) => MaybePromise<T>;
    } & Options<A, C>,
    post?: ApiPostFunction<T, C>,
  ) {
    const { type, args, resolve, model, ...options } = config;
    this.model = model;
    this.type = type;
    if (args) {
      this.args = this.formatArgs(args);
      this.validation = z.object(args);
    }

    this.options = options;

    this.fn = resolve;
    this.resolve = this.resolve.bind(this);
    this.post = post;
  }

  formatArg(row: ZodTypeAny, key: string, required = true): GraphQLInputType {
    const getType = (row: ZodTypeAny, key: string): GraphQLInputType => {
      if (row instanceof ZodEffects) {
        return getType(row.innerType(), key);
      }

      if (row instanceof ZodArray) {
        return new GraphQLList(getType(row.element, key));
      }

      if (row instanceof ZodObject) {
        const objName = `${this.type}${row.description || key}`;
        const typeName = `${objName}Input`;

        if (!GraphQLRequest.INPUTS[typeName]) {
          GraphQLRequest.INPUTS[typeName] = new GraphQLInputObjectType({
            name: typeName,
            fields: this.formatArgs(row.shape, objName),
          });
        }

        return GraphQLRequest.INPUTS[typeName];
      }

      if (row instanceof ZodBoolean) {
        return GraphQLBoolean;
      }

      if (row instanceof ZodString) {
        return row._def.checks.some(
          (check) => check.kind === 'regex' && check.regex === idReg,
        )
          ? GraphQLID
          : GraphQLString;
      }

      if (row instanceof ZodEnum) {
        // TODO FIX ENUM
        return GraphQLString;
      }

      if (row instanceof ZodNumber) {
        return row._def.checks.some((check) => check.kind === 'int')
          ? GraphQLInt
          : GraphQLFloat;
      }

      throw new Error(`Unsupported type at ${key}`);
    };

    if (row instanceof ZodOptional) {
      return this.formatArg(row._def.innerType, key, false);
    }

    if (required) return new GraphQLNonNull(getType(row, key));

    return getType(row, key);
  }

  formatArgs(
    config: ZodRawShape,
    name = '',
  ): Record<string, { type: GraphQLInputType }> {
    return Object.fromEntries(
      Object.entries(config).map(([key, row]) => [
        key,
        { type: this.formatArg(row, `${name}${upperFirst(key)}`) },
      ]),
    );
  }

  resolve(
    _parent: any,
    args: ZodInfer<ZodObject<A>>,
    req: LocalRequest,
    info: GraphQLResolveInfo,
  ) {
    return this.request(args, req, info);
  }

  @Auth()
  @Validation()
  @DbError()
  @Pre()
  @Populate()
  @Post()
  request(args: any, req: LocalRequest, info: GraphQLResolveInfo) {
    return this.fn(args, req, info);
  }
}
