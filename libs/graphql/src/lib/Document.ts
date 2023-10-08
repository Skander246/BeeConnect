import isEmpty from 'lodash/isEmpty';
import upperFirst from 'lodash/upperFirst';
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
  PickValues,
  First,
  Join,
  OmitNullable,
  OmitType,
  Rest,
  TuplifyUnion,
  Prev,
  PickDeep,
} from './types';
import getGQL from './utils/getGQL';

export type FragmentKeys<T, Parent = never, D extends number = 5> = [
  D,
] extends [never]
  ? never
  : T extends Fragment<any>
  ? Parent
  : T extends (infer R)[]
  ? FragmentKeys<R, Parent, Prev[D]>
  : T extends AnyObject
  ? NonNullable<
      { [K in keyof T]?: FragmentKeys<T[K], Join<Parent, K>, Prev[D]> }[keyof T]
    >
  : never;

export type SchemaFragmentTuple<T extends SchemaConfig, K> = TuplifyUnion<
  PickValues<T, K>
>;

export type DocumentFragments<T extends Document<any, any, any>> = TuplifyUnion<
  PickValues<DocumentSchema<T>, T['_fk']>
>;

export type FragmentTuplePaths<T> = T extends any[]
  ?
      | (First<T> extends Fragment<any> ? First<T>['_paths'] : never)
      | (Rest<T> extends []
          ? never
          : Rest<T> extends Fragment<any>[]
          ? FragmentTuplePaths<Rest<T>>
          : never)
  : never;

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
export type Upload = { required: boolean; multiple?: boolean };

type UploadTypeMultiple<T extends Upload> = T['multiple'] extends true
  ? File[]
  : File;

type UploadType<T extends Upload> = T['required'] extends true
  ? UploadTypeMultiple<T>
  : UploadTypeMultiple<T> | undefined;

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
> = PickDeep<T['_output'], AddStart<T['_start'], P>>;

export type DocumentResult<
  T extends Document<any, any, any>,
  P extends T['_paths'] = never,
> = {
  [K in DocumentOperationName<T>]: DocumentOutput<T, P> & T['_staticOutput'];
};

export class Document<
  S extends SchemaConfig,
  V extends Record<string, VariablesConfig> = Record<never, VariablesConfig>,
  T extends 'query' | 'mutation' = any,
  N extends string = string,
  U extends Record<string, Upload> = Record<never, Upload>,
  Fk = FragmentKeys<S>,
  Paths = FragmentTuplePaths<SchemaFragmentTuple<S, Fk>>,
  Output = SchemaConfigToTs<S>,
  Variables = VariablesConfigToTs<V> & {
    [K in keyof U]: UploadType<U[K]>;
  },
  Start = DocumentStart<S>,
  StaticOutput = [Fk] extends [never]
    ? unknown
    : OmitNullable<OmitType<Output, Fk>>,
> {
  schema: S;
  operationType: T;
  variables?: V;
  operationName: N;
  uploads?: U;
  readonly _output: Output;
  readonly _paths: Paths;
  readonly _variables: Variables;
  readonly _start: Start;
  readonly _staticOutput: StaticOutput;
  readonly _fk: Fk;
  private paths = [] as string[];
  private FRAGMENT_PATH = '____fragment___';

  constructor(doc: {
    schema: S;
    operationType: T;
    variables?: V;
    operationName: N;
    uploads?: U;
  }) {
    this.schema = doc.schema;
    this.operationType = doc.operationType;
    this.variables = doc.variables;
    this.operationName = doc.operationName;
    this.uploads = doc.uploads;
    this._output = null as any;
    this._paths = null as any;
    this._variables = null as any;
    this._start = null as any;
    this._staticOutput = null as any;
    this._fk = null as any;

    this.paths = this.schemaToPaths(this.schema);
  }

  getVariables() {
    if (!this.variables)
      throw new Error(
        `Variables is not defined for document ${this.operationName}`,
      );
    return Object.fromEntries(
      Object.entries(this.variables).map(([key, value]) => [key, value.type]),
    ) as { [K in keyof V]: V[K]['type'] };
  }

  private schemaToPaths = (s: SchemaConfig): string[] => {
    if (s instanceof ZodType) return [];
    if (s instanceof Fragment) return [this.FRAGMENT_PATH];
    if (Array.isArray(s)) return this.schemaToPaths(s[0]);

    return Object.entries(s).map(([k, v]) => {
      return [k, ...this.schemaToPaths(v)].join('.');
    });
  };

  private getVariableGraphqlType({ name, type }: VariablesConfig): string {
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

  private getOperation(content: string) {
    if (!(isEmpty(this.variables) && isEmpty(this.uploads))) {
      const variables = this.variables || ({} as V);
      const uploads = this.uploads || ({} as U);

      const variablesTypes = Object.entries(variables).map(([key, value]) => {
        let type = this.getVariableGraphqlType(value);
        if (!value.type.isOptional()) {
          type += '!';
        }

        return `$${key}: ${type}`;
      });

      const uploadValues = Object.entries(uploads).map(
        ([key, { required, multiple }]) => {
          const varName = multiple ? '[Upload]' : 'Upload';
          return `$${key}: ${varName}${required ? '!' : ''}`;
        },
      );

      const variablesValues = Object.entries({ ...variables, ...uploads })
        .map(([key]) => `${key}: $${key}`)
        .join(', ');

      const doc = `${this.operationType} ${upperFirst(this.operationName)}(${[
        ...variablesTypes,
        ...uploadValues,
      ].join(', ')}){${this.operationName}(${variablesValues}) ${content} }`;

      return doc;
    }

    return `${this.operationType} {${this.operationName} ${content}}`;
  }

  doc(fields?: Paths[]) {
    const fragments = [] as string[];
    const content = getGQL(
      this.schema,
      ({ doc }) => {
        fragments.push(doc);
      },
      fields
        ? this.paths
            .map((p) => {
              if (p.includes(this.FRAGMENT_PATH)) {
                if (!fields || fields.length === 0) return [];
                return fields.map((f) =>
                  p.replace(this.FRAGMENT_PATH, f as string),
                );
              }
              return p;
            })
            .flat()
        : [],
    );

    return `${this.getOperation(content)}${fragments.join('\n')}`;
  }

  gql(fields?: Paths[]) {
    return gql(this.doc(fields));
  }
}
