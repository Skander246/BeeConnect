import { disableFragmentWarnings } from 'graphql-tag';
import { infer as ZodInfer, ZodType } from 'zod';

import { gql } from '@apollo/client';

import { AnyObject, Join } from './types';
import getGQL from './utils/getGQL';

disableFragmentWarnings();

export type SchemaConfig =
  | Fragment<any>
  | ZodType
  | { [key: string]: SchemaConfig }
  | [SchemaConfig];

export type SchemaConfigToTs<T, IGNORE = never> = [T] extends [IGNORE]
  ? unknown
  : T extends [infer R]
  ? SchemaConfigToTs<R, IGNORE>[]
  : T extends ZodType
  ? ZodInfer<T>
  : T extends Fragment<any>
  ? T['_output']
  : T extends Record<string, SchemaConfig>
  ? { [K in keyof T]: SchemaConfigToTs<T[K], IGNORE> }
  : never;

type Empty<T> = T extends Record<string, never>
  ? true
  : T extends (infer R)[]
  ? Empty<R>
  : false;

export type Paths<T> = T extends string
  ? never
  : T extends number
  ? never
  : T extends boolean
  ? never
  : T extends (infer R)[]
  ? Paths<R>
  : T extends AnyObject
  ? {
      [K in keyof T]-?: Empty<T[K]> extends true ? never : Join<K, Paths<T[K]>>;
    }[keyof T]
  : string;

export type FragmentType<T extends Fragment<any>> = T['_output'];

export class Fragment<
  T extends SchemaConfig,
  Output = SchemaConfigToTs<T>,
  FragmentPaths = Paths<Output>,
> {
  config: T;
  type: string;
  name: string;
  _output: Output;
  _paths: FragmentPaths;

  constructor(type: string, config: T) {
    this.config = config;
    this.type = type;
    this.name = type.toUpperCase();
    this._output = null as any;
    this._paths = null as any;
  }

  doc(paths: FragmentPaths[] = []) {
    const fragments = [] as { name: string; gql: string }[];

    const doc = getGQL(
      this.config,
      (fragment, paths) => {
        if (!fragments.some((f) => f.name === fragment.name)) {
          fragments.push({ gql: fragment.doc(paths), name: fragment.name });
        }
      },
      paths as string[],
    );

    return `fragment ${this.name} on ${this.type} ${doc} ${fragments
      .map((f) => f.gql)
      .join('\n')}`;
  }

  gql(fields?: FragmentPaths[]) {
    return gql(this.doc(fields));
  }
}
