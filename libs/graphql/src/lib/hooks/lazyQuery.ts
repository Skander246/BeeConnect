import { useLazyQuery, LazyQueryHookOptions, QueryTuple } from '@apollo/client';

import { Document, DocumentResult } from '../Document';

export type LazyQueryOptions<
  T extends Document<any, any, 'query'>,
  P extends T['_paths'] = never,
> = LazyQueryHookOptions<DocumentResult<T, P>, T['_variables']>;

export type LocalLazyQuery<
  T extends Document<any, any, 'query'>,
  P extends T['_paths'] = never,
> = (
  options?: LazyQueryOptions<T, P>,
) => QueryTuple<DocumentResult<T, P>, T['_variables']>;

export function lazyQuery<
  T extends Document<any, any, 'query'>,
  U extends string,
  P extends [T['_paths'] & U, ...(T['_paths'] & U)[]] = never,
>(doc: T, paths?: P): LocalLazyQuery<T, P[number]>;

export function lazyQuery<
  T extends Document<any, any, 'query'>,
  C extends T['_paths'],
>(doc: T, paths?: C[]): LocalLazyQuery<T, C>;

export function lazyQuery<
  T extends Document<any, any, 'query'>,
  C extends T['_paths'],
>(doc: T, paths?: C[]) {
  const query = doc.gql(paths);
  return function useLazyQueryCall(options) {
    return useLazyQuery(query, options);
  } as LocalLazyQuery<T, C>;
}
