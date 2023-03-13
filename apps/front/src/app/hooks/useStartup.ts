import { isAfter } from 'date-fns';
import localforage from 'localforage';
import { useEffect, useRef, useState } from 'react';

import { setToken } from '@config/apollo';
import { mutation } from '@libs/graphql';
import { Auth } from '@libs/requests/lib/auth/types';
import { REFRESH_MUTATION } from '@libs/requests/token/documents';
import { User } from '@libs/requests/user/types';

const useRefresh = mutation(REFRESH_MUTATION, [
  'user.id',
  'user.email',
  'user.isActive',
  'user.role',
  'user.username',
  'token.accessToken',
  'token.expiresIn',
  'token.tokenType',
  'token.refreshToken',
]);

export default function useStartup(onDone: (user: User) => void) {
  const [done, setDone] = useState(false);

  const [refresh] = useRefresh({
    onError: () => {
      localforage.removeItem('auth');
      setDone(true);
    },
    onCompleted: (data) => {
      localforage.setItem('auth', JSON.stringify(data.refresh));
      onDone(data.refresh.user);
      setToken(data.refresh.token);
      setDone(true);
    },
  });

  const called = useRef(false);

  useEffect(() => {
    if (!called.current) {
      called.current = true;
      localforage
        .getItem<string | null>('auth')
        .then((authString) => {
          if (authString) {
            const auth: Auth = JSON.parse(authString);
            if (!auth.token.refreshToken) {
              if (isAfter(new Date(auth.token.expiresIn), new Date())) {
                setToken(auth.token);
              }
              setDone(true);
            } else {
              refresh({
                variables: {
                  refreshToken: auth.token.refreshToken,
                  user: auth.user.id,
                },
              });
            }
          } else {
            setDone(true);
          }
        })
        .catch(() => setDone(true));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return done;
}
