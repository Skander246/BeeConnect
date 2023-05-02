import localforage from 'localforage';
import { useContext } from 'react';

import { setToken } from '@config/apollo';
import { Auth, AUTH_PATHS } from '@config/auth';
import {
  Document,
  LocalMutation,
  graphQLResult,
  MutationOptions,
} from '@libs/graphql';
import { AUTH_FRAGMENT } from '@libs/requests/auth/types';
import { AuthContext } from '@providers/AuthProvider';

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

  return [call, state] as ReturnType<
    LocalMutation<T, (typeof AUTH_PATHS)[number]>
  >;
}

export default useAuth;
