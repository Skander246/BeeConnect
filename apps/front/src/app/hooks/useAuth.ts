import localforage from 'localforage';
import { useContext } from 'react';

import { MutationTuple } from '@apollo/client';
import { setToken } from '@config/apollo';
import {
  Document,
  LocalMutation,
  graphQLResult,
  MutationOptions,
  DocumentResult,
} from '@libs/graphql';
import { Auth, AUTH_FRAGMENT } from '@libs/requests/auth/types';
import { AuthContext } from '@providers/AuthProvider';

export const AUTH_PATHS = [
  'user.id',
  'user.email',
  'user.isActive',
  'user.role',
  'user.username',
  'token.accessToken',
  'token.expiresIn',
  'token.tokenType',
  'token.refreshToken',
] satisfies (typeof AUTH_FRAGMENT._paths)[];

function useAuth<T extends Document<typeof AUTH_FRAGMENT, any, 'mutation'>>({
  useMutation,
  options = {},
  stayConnected = true,
}: {
  useMutation: LocalMutation<T, (typeof AUTH_PATHS)[number]>;
  options?: MutationOptions<T, (typeof AUTH_PATHS)[number]>;
  stayConnected?: boolean;
}) {
  const { setUser } = useContext(AuthContext);

  function persistUser(data: Auth) {
    const result = { ...data };
    if (!stayConnected) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      delete result.token.refreshToken;
    }
    localforage.setItem('auth', JSON.stringify(result));
  }

  const [call, state] = useMutation({
    ...options,
    onCompleted: (data) => {
      const result = graphQLResult(data) as unknown as Auth;
      setToken(result.token);
      persistUser(result);
      setUser(result.user);
      if (options.onCompleted) {
        options.onCompleted(data);
      }
    },
  });

  return [call, state] as MutationTuple<DocumentResult<T>, T['_variables']>;
}

export default useAuth;
