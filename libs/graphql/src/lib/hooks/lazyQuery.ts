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
  C extends T['_paths'] = never,
>(doc: T, paths?: P | C[]) {
  const query = doc.gql(paths);
  return function useLazyQueryCall(options) {
    return useLazyQuery(query, options);
  } as LocalLazyQuery<T, P[number] | C>;
}
