import { useQuery, QueryHookOptions, QueryResult } from '@apollo/client';

import { Document, DocumentResult } from '../Document';

export type QueryOptions<
  T extends Document<any, any, 'query'>,
  Fields extends T['_paths'] = never,
> = QueryHookOptions<DocumentResult<T, Fields>, T['_variables']>;

export type QueryReturnType<
  T extends Document<any, any, 'query'>,
  P extends T['_paths'],
> = QueryResult<DocumentResult<T, P>, T['_variables']>;

export type LocalQuery<
  T extends Document<any, any, 'query'>,
  P extends T['_paths'] = never,
> = (options?: QueryOptions<T, P>) => QueryReturnType<T, P>;

export function query<
  T extends Document<any, any, 'query'>,
  U extends string,
  P extends [T['_paths'] & U, ...(T['_paths'] & U)[]] = never,
>(doc: T, p?: P): LocalQuery<T, P[number]>;

export function query<
  T extends Document<any, any, 'query'>,
  C extends T['_paths'],
>(doc: T, p?: C[]): LocalQuery<T, C>;

export function query<
  T extends Document<any, any, 'query'>,
  C extends T['_paths'],
>(doc: T, p?: C) {
  const query = doc.gql(p);

  return function useQueryCall(options) {
    return useQuery(query, options);
  } as LocalQuery<T, C>;
}
