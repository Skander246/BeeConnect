import { upperFirst } from 'lodash';
import {
  ZodType,
  ZodString,
  ZodBoolean,
  ZodNumber,
  infer as ZodInfer,
  ZodArray,
  ZodOptional,
  ZodObject,
} from 'zod';

import { gql } from '@apollo/client';

import { Fragment, Paths, SchemaConfig, SchemaConfigToTs } from './Fragment';
import {
  AddStart,
  AnyObject,
  First,
  OmitNullable,
  Prev,
  Rest,
  SelectType,
  TuplifyUnion,
} from './types';
import getGQL from './utils/getGQL';

export type SchemaFragment<T, D extends number = 5> = [D] extends [never]
  ? never
  : T extends Fragment<any>
  ? T
  : T extends [infer R]
  ? R extends SchemaConfig
    ? SchemaFragment<R, Prev[D]>
    : never
  : T extends ZodType
  ? never
  : T extends Record<string, SchemaConfig>
  ? { [K in keyof T]-?: SchemaFragment<T[K], Prev[D]> }[keyof T]
  : never;

export type SchemaFragmentTuple<T extends SchemaConfig> = TuplifyUnion<
  SchemaFragment<T>
>;

export type DocumentFragments<T extends Document<any, any, any>> =
  SchemaFragmentTuple<DocumentSchema<T>>;

export type FragmentTuplePaths<T extends any[], D extends number = 3> = [
  D,
] extends [never]
  ? never
  :
      | (First<T> extends Fragment<any> ? First<T>['_paths'] : never)
      | (Rest<T> extends []
          ? never
          : Rest<T> extends Fragment<any>[]
          ? FragmentTuplePaths<Rest<T>, Prev[D]>
          : never);

export type DocumentStart<S, P = never> = S extends [infer R]
  ? DocumentStart<R, P>
  : S extends ZodType
  ? never
  : S extends Fragment<any>
  ? P
  : S extends AnyObject
  ? {
      [K in keyof S]: DocumentStart<S[K], K>;
    }[keyof S]
  : never;

export type DocumentNonFilterKeys<S> = Paths<
  SchemaConfigToTs<S, Fragment<any>>
>;

export type VariableType = ZodType | [VariableType];

export type VariablesObject = {
  [K: string]: VariableType | VariablesObject | [VariablesObject];
};

export type VariablesConfig = { name?: string; type: ZodType };

export type VariablesConfigToTs<T extends Record<string, VariablesConfig>> =
  ZodInfer<
    ZodObject<{
      [K in keyof T]: T[K]['type'];
    }>
  >;

export type DocumentSchema<T> = T extends Document<infer R, any> ? R : never;

export type DocumentVariables<T> = T extends Document<any, infer R> ? R : never;

export type DocumentOperationName<T> = T extends Document<
  any,
  any,
  any,
  infer R
>
  ? R
  : never;

export type DocumentPaths<T extends Document<any, any, any, any>> =
  FragmentTuplePaths<DocumentFragments<T>>;

export type DocumentOutput<
  T extends Document<any, any, any>,
  P extends T['_paths'] = never,
> = OmitNullable<SelectType<T['_output'], AddStart<T['_start'], P>>>;

export type DocumentResult<
  T extends Document<any, any, any>,
  P extends T['_paths'] = never,
> = {
  [K in DocumentOperationName<T>]: DocumentOutput<T, P> & T['_staticOutput'];
};

export class Document<
  S extends SchemaConfig,
  V extends Record<string, VariablesConfig>,
  T extends 'query' | 'mutation' = any,
  N extends string = string,
  Paths = FragmentTuplePaths<SchemaFragmentTuple<S>>,
  Output = SchemaConfigToTs<S>,
  Variables = VariablesConfigToTs<V>,
  Start = DocumentStart<S>,
  StaticOutput = SchemaConfigToTs<S, Fragment<any>>,
> {
  schema: S;
  operationType: T;
  variables?: V;
  operationName: N;
  readonly _output: Output;
  readonly _paths: Paths;
  readonly _variables: Variables;
  readonly _start: Start;
  readonly _staticOutput: StaticOutput;

  constructor(doc: {
    schema: S;
    operationType: T;
    variables?: V;
    operationName: N;
  }) {
    this.schema = doc.schema;
    this.operationType = doc.operationType;
    this.variables = doc.variables;
    this.operationName = doc.operationName;
    this._output = null as any;
    this._paths = null as any;
    this._variables = null as any;
    this._start = null as any;
    this._staticOutput = null as any;
  }

  getVariableGraphqlType({ name, type }: VariablesConfig): string {
    if (type instanceof ZodArray) {
      return `[${this.getVariableGraphqlType({ type: type.element, name })}]`;
    }

    if (type instanceof ZodOptional) {
      return this.getVariableGraphqlType({ type: type._def.innerType, name });
    }

    if (name) return name;

    if (type instanceof ZodString) {
      return 'String';
    }
    if (type instanceof ZodNumber) {
      return 'Int';
    }
    if (type instanceof ZodBoolean) {
      return 'Boolean';
    }

    throw new Error(
      `Name is required at variables with type ${type.constructor.name}`,
    );
  }

  getOperation(content: string) {
    if (this.variables && Object.keys(this.variables).length) {
      const variablesTypes = Object.entries(this.variables)
        .map(([key, value]) => {
          let type = this.getVariableGraphqlType(value);
          if (!value.type.isOptional()) {
            type += '!';
          }

          return `$${key}: ${type}`;
        })
        .join(', ');

      const variablesValues = Object.entries(this.variables)
        .map(([key]) => `${key}: $${key}`)
        .join(', ');

      const doc = `${this.operationType} ${upperFirst(
        this.operationName,
      )}(${variablesTypes}){${
        this.operationName
      }(${variablesValues}) ${content} }`;

      return doc;
    }

    return `${this.operationType} {${this.operationName} ${content}}`;
  }

  doc(fields?: Paths[]) {
    const fragments = [] as Fragment<any>[];
    const content = getGQL(
      this.schema,
      (fragment) => {
        fragments.push(fragment);
      },
      fields as string[],
    );

    return `${this.getOperation(content)}${fragments.map((f) =>
      f.doc(fields as string[]),
    )}`;
  }

  gql(fields?: Paths[]) {
    return gql(this.doc(fields));
  }
}
