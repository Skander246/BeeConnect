import {
  useMutation,
  MutationHookOptions,
  MutationTuple,
} from '@apollo/client';

import { Document, DocumentResult } from '../Document';

export type MutationOptions<
  T extends Document<any, any, 'mutation'>,
  P extends T['_paths'],
> = MutationHookOptions<DocumentResult<T, P>, T['_variables']>;

export type LocalMutation<
  T extends Document<any, any, 'mutation'>,
  P extends T['_paths'],
> = (
  options?: MutationOptions<T, P>,
) => MutationTuple<DocumentResult<T, P>, T['_variables']>;

export function mutation<
  T extends Document<any, any, 'mutation'>,
  U extends string,
  P extends [T['_paths'] & U, ...(T['_paths'] & U)[]] = never,
>(doc: T, paths?: P): LocalMutation<T, P[number]>;

export function mutation<
  T extends Document<any, any, 'mutation'>,
  C extends T['_paths'] = never,
>(doc: T, paths?: C[]): LocalMutation<T, C>;

export function mutation<
  T extends Document<any, any, 'mutation'>,
  C extends T['_paths'] = never,
>(doc: T, paths?: C[]) {
  const mutation = doc.gql(paths);

  return function useMutationCall(options) {
    return useMutation(mutation, options);
  } as LocalMutation<T, C>;
}
