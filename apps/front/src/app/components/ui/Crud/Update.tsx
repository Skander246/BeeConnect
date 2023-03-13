import {
  ComponentType,
  useContext,
  useEffect,
  useMemo,
  createContext,
} from 'react';
import { useMatch, useParams, useResolvedPath } from 'react-router-dom';

import { MutationHookOptions } from '@apollo/client';
import {
  graphQLResult,
  LocalMutation,
  Document,
  DocumentOutput,
  LocalLazyQuery,
  DocumentResult,
} from '@libs/graphql';
import { GetVariables } from '@libs/requests/generic';

import { FormProps } from './Create';
import { SnackBarContext } from './SnackbarProvider';

export const ItemContext = createContext(null as any);

interface UpdateProps<
  T extends Document<any, typeof GetVariables, 'mutation'>,
  P extends T['_paths'],
  G extends Document<any, any, 'query'>,
  GP extends G['_paths'],
> {
  api: LocalMutation<T, P>;
  get: LocalLazyQuery<G, GP>;
  Form: ComponentType<
    FormProps<Omit<T['_variables'], 'id'>, DocumentOutput<G, GP>>
  >;
  onDone: (item: DocumentResult<T, P>) => void;
  onClose: () => void;
  mutationOptions?: MutationHookOptions<any, any>;
}

const Update = <
  T extends Document<any, typeof GetVariables, 'mutation'>,
  P extends T['_paths'],
  G extends Document<any, any, 'query'>,
  GP extends G['_paths'],
>({
  api: useApi,
  get: useGet,
  Form,
  onDone,
  onClose,
  mutationOptions = {},
}: UpdateProps<T, P, G, GP>) => {
  const params = useParams();
  const path = useResolvedPath('update/:id');
  const open = useContext(SnackBarContext);
  const match = useMatch<'id', string>(path.pathname);

  const [get, getState] = useGet({
    fetchPolicy: 'network-only',
    onError: (error) => {
      open({ message: error.message, severity: 'error' });
    },
  });
  const [call, updateState] = useApi({
    ...mutationOptions,
    onCompleted: onDone,
    onError: (error) => {
      open({ message: error.message, severity: 'error' });
    },
  });

  const id = params['id'] || match?.params.id;

  const item = useMemo(() => {
    if (!getState.data) return;
    return graphQLResult(getState.data) as DocumentOutput<G, GP>;
  }, [getState.data]);

  useEffect(() => {
    if (id) {
      get({ variables: { id } });
    }
  }, [id, get]);

  return (
    <ItemContext.Provider value={item || null}>
      <Form
        onClose={onClose}
        item={item}
        loading={updateState.loading || getState.loading}
        error={updateState.error}
        refetch={getState.refetch}
        onSubmit={(values) => {
          if (id)
            call({
              variables: { ...values, id },
            });
        }}
      />
    </ItemContext.Provider>
  );
};

export default Update;
