import { ComponentType, useContext } from 'react';

import { ApolloError, MutationHookOptions } from '@apollo/client';
import { LocalMutation, Document, DocumentResult } from '@libs/graphql';

import { SnackBarContext } from './SnackbarProvider';

export interface FormProps<V, G = never> {
  error?: ApolloError;
  onSubmit: (values?: V) => void;
  onClose: () => void;
  loading?: boolean;
  isCreate?: boolean;
  item?: G;
  refetch?: () => void;
}

interface CreateProps<
  T extends Document<any, any, 'mutation'>,
  P extends T['_paths'],
> {
  api: LocalMutation<T, P>;
  Form: ComponentType<FormProps<T['_variables']>>;
  onDone: (item: DocumentResult<T, P>) => void;
  onClose: () => void;
  mutationOptions?: MutationHookOptions;
}

const Create = <
  T extends Document<any, any, 'mutation'>,
  P extends T['_paths'],
>({
  api: useApi,
  Form,
  onDone,
  onClose,
  mutationOptions = {},
}: CreateProps<T, P>) => {
  const open = useContext(SnackBarContext);
  const [call, { loading, error }] = useApi({
    ...mutationOptions,
    onCompleted: onDone,
    onError: (error) => {
      open({ message: error.message, severity: 'error' });
    },
  });

  return (
    <Form
      onClose={onClose}
      loading={loading}
      error={error}
      isCreate={true}
      onSubmit={(values) => {
        call({ variables: values });
      }}
    />
  );
};

export default Create;
