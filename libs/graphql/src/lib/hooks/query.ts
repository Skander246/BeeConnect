import { useQuery, QueryHookOptions, QueryResult } from '@apollo/client';

import { Document, DocumentResult } from '../Document';

export type QueryOptions<
  T extends Document<any, any, 'query'>,
  Fields extends T['_paths'] = never,
> = QueryHookOptions<DocumentResult<T, Fields>, T['_variables']>;

export type QueryReturnType<
  T extends Document<any, any, 'query'>,
  P extends T['_paths'][],
> = QueryResult<DocumentResult<T, P[number]>, T['_variables']>;

export type LocalQuery<
  T extends Document<any, any, 'query'>,
  P extends T['_paths'] = never,
> = (options?: QueryOptions<T, P>) => QueryReturnType<T, P>;

export function query<
  T extends Document<any, any, 'query'>,
  U extends string,
  P extends [T['_paths'] & U, ...(T['_paths'] & U)[]] = never,
  C extends T['_paths'] = never,
>(doc: T, p?: P | C[]) {
  const query = doc.gql(p);

  return function useQueryCall(options) {
    return useQuery(query, options);
  } as LocalQuery<T, P[number] | C>;
}
