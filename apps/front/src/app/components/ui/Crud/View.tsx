import { ComponentType, useContext, useMemo } from 'react';
import { useMatch, useParams, useResolvedPath } from 'react-router-dom';

import {
  graphQLResult,
  LocalQuery,
  Document,
  DocumentOutput,
} from '@libs/graphql';
import { GetVariables } from '@libs/requests/generic';

import { SnackBarContext } from './SnackbarProvider';

export interface ViewComponentProps<
  T extends Document<any, typeof GetVariables, 'query'>,
  P extends T['_paths'],
> {
  item: DocumentOutput<T, P>;
  onClose?: () => void;
  refetch?: () => void;
}

interface ViewProps<
  T extends Document<any, typeof GetVariables, 'query'>,
  P extends T['_paths'],
> {
  api: LocalQuery<T, P>;
  onClose: () => void;
  Component: ComponentType<ViewComponentProps<T, P>>;
}

const View = <
  T extends Document<any, typeof GetVariables, 'query'>,
  P extends T['_paths'],
>({
  api: useApi,
  Component,
  onClose,
}: ViewProps<T, P>) => {
  const params = useParams();
  const path = useResolvedPath(':id');
  const open = useContext(SnackBarContext);
  const match = useMatch<'id', string>(path.pathname);

  const id = params['id'] || (match?.params.id as string);

  const { data, refetch } = useApi({
    variables: { id },
    onError: (error) => {
      open({ message: error.message, severity: 'error' });
    },
  });

  const item = useMemo(() => {
    if (!data) return;
    return graphQLResult(data);
  }, [data]);

  if (!item) return null;

  return <Component refetch={refetch} onClose={onClose} item={item as any} />;
};

export default View;
