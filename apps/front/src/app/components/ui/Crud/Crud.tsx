import {
  ComponentType,
  forwardRef,
  useCallback,
  useMemo,
  useImperativeHandle,
} from 'react';
import {
  Route,
  Routes,
  useMatch,
  useNavigate,
  useResolvedPath,
  useSearchParams,
} from 'react-router-dom';
import { ZodString } from 'zod';

import { MutationHookOptions } from '@apollo/client';
import { Header } from '@components/data-display/Table';
import TableAction from '@components/data-display/TableAction';
import { InputFilters } from '@components/inputs/Menu';
import {
  Document,
  mutation,
  query,
  lazyQuery,
  graphQLResult,
  Fragment,
  OmitNullable,
  SelectType,
  DocumentOutput,
} from '@libs/graphql';
import {
  ListVariablesConfig,
  DeleteVariables,
  GetVariables,
  ListSchemaConfig,
} from '@libs/requests/generic';
import Close from '@mui/icons-material/Close';
import Dialog from '@mui/material/Dialog';

import Create, { FormProps } from './Create';
import Delete from './Delete';
import List from './List';
import SnackBarProvider from './SnackbarProvider';
import Update from './Update';
import View, { ViewComponentProps } from './View';

export type CrudFormProps<
  D extends Document<any, any, 'query'>,
  P extends D['_paths'][] = never,
> = Omit<FormProps<any, DocumentOutput<D, P[number]>>, 'onSubmit'>;

const LIMIT = 10;

type Item<T> = T extends { id: string } ? T : never;

type CrudFragment<T> = T extends Document<infer R, any>
  ? R extends ListSchemaConfig<infer Item>
    ? Item extends Fragment<any>
      ? Item
      : never
    : never
  : never;

type CrudItem<
  T extends Document<ListSchemaConfig<any>, any>,
  LP extends T['_paths'][],
> = OmitNullable<SelectType<T['_output']['data'][number], LP[number] | 'id'>>;

export const Modal = ({
  path,
  children,
  className,
  fullWidth = true,
}: {
  path: string;
  children?: React.ReactNode;
  className?: string;
  fullWidth?: boolean;
}) => {
  const p = useResolvedPath(path);
  const match = useMatch(p.pathname);
  const navigate = useNavigate();

  if (match)
    return (
      <Dialog fullWidth={fullWidth} maxWidth="lg" open={!!match}>
        <div
          css={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            minHeight: '50vh',
            padding: '2rem',
            paddingBottom: '3rem',
            position: 'relative',
          }}
          className={className}
        >
          <Close
            css={{
              position: 'absolute',
              top: '2rem',
              right: '2rem',
              cursor: 'pointer',
            }}
            fontSize="large"
            color="error"
            onClick={() => navigate('.', { replace: true })}
          />
          {children}
        </div>
      </Dialog>
    );

  return null;
};

export default function makeCrud<
  S extends string,
  L extends Document<
    ListSchemaConfig<any>,
    typeof ListVariablesConfig,
    'query'
  >, // List Variables
  LP extends [L['_paths'] & S, ...(L['_paths'] & S)[]], // List filter paths
  G extends Document<any, typeof GetVariables, 'query'> = never, // Get item Variables
  GP extends G['_paths'][] = never, // Get filter paths
  C extends Document<CrudFragment<L>, any, 'mutation'> = never, // Create Api Parameter
  U extends Document<CrudFragment<L>, typeof GetVariables, 'mutation'> = never, // Update item Variables
  UP extends G['_paths'][] = never, // Update filter paths
>({
  List: ListQuery,
  Get: GetQuery,
  Create: CreateMutation,
  Update: UpdateMutation,
  Delete: DeleteMutation,
  headers,
  Form: FormProp,
  CreateForm: CreateFormProp,
  UpdateForm: UpdateFormProp,
  paths,
  filtersTypes = [],
  viewPaths,
  updatePaths,
  mutationOptions,
  View: ViewComponent,
}: {
  List: L;
  headers: Header<Item<CrudItem<L, LP>>>[];
  Create?: C;
  Update?: U;
  Get?: G;
  Delete?: Document<ZodString, typeof DeleteVariables, 'mutation'>;
  Form?: ComponentType<
    FormProps<
      C['_variables'] & Omit<U['_variables'], 'id'>,
      DocumentOutput<G, UP[number]>
    >
  >;
  CreateForm?: ComponentType<FormProps<C['_variables']>>;
  UpdateForm?: ComponentType<
    FormProps<Omit<U['_variables'], 'id'>, DocumentOutput<G, UP[number]>>
  >;
  View?: ComponentType<ViewComponentProps<DocumentOutput<G, GP[number]>>>;
  paths: LP;
  viewPaths?: GP;
  updatePaths?: UP;
  mutationOptions?: MutationHookOptions;
  filtersTypes?: InputFilters[];
}) {
  const CreateForm = CreateFormProp || (FormProp as typeof CreateFormProp);
  const UpdateForm = UpdateFormProp || (FormProp as typeof UpdateFormProp);

  const useList = query(ListQuery, [...paths, 'id'] as any);
  const useGet = GetQuery && query(GetQuery, viewPaths as any);
  const useLazyGet = GetQuery && lazyQuery(GetQuery, updatePaths as any);
  const useCreate = CreateMutation && mutation(CreateMutation, paths);
  const useUpdate = UpdateMutation && mutation(UpdateMutation, paths);
  const useDelete = DeleteMutation && mutation(DeleteMutation, []);

  interface CrudProps {
    handleFilters?: (search: Record<string, string | null>) => L['_variables'];
    formVariant?: 'modal' | 'page';
    createRedirectPath?: string | ((item: CrudItem<L, LP>) => string);
    updateRedirectPath?: string | ((item: CrudItem<L, LP>) => string);
    renderTableActions?: (
      row: Item<CrudItem<L, LP>>,
      index: number,
      defaultActions: React.ReactNode,
    ) => React.ReactNode;
  }

  interface CrudRef {
    refetch: (variables?: L['_variables']) => void;
  }

  const Crud = forwardRef<CrudRef, CrudProps>(
    (
      {
        handleFilters = (search) =>
          ({
            ...search,
            offset: Number(search['offset']) || 0,
            limit: Number(search['limit']) || LIMIT,
          } as any),
        formVariant = 'modal',
        createRedirectPath = '.',
        updateRedirectPath = '.',
        renderTableActions,
      },
      ref,
    ) => {
      const [searchParams, setSearchParams] = useSearchParams();
      const search = Object.fromEntries(
        [...searchParams.keys()].map((key) => [key, searchParams.get(key)]),
      );

      const navigate = useNavigate();
      const filters = handleFilters(search);
      const { data: list, refetch } = useList({ variables: filters });

      const { offset, data, limit, count } = useMemo(() => {
        if (!list)
          return {
            offset: 0,
            limit: 0,
            data: [] as Item<CrudItem<L, LP>>[],
            count: 0,
          };
        return graphQLResult(list as any) as {
          data: Item<CrudItem<L, LP>>[];
          limit: number;
          count: number;
          offset: number;
        };
      }, [list]);

      function onPageChange(page: number) {
        setSearchParams(
          { ...search, offset: String((page - 1) * LIMIT) },
          { replace: true },
        );
      }

      function onLimitChange(limit: number) {
        setSearchParams(
          { ...search, offset: '0', limit: String(limit) },
          { replace: true },
        );
      }

      const onDone = useCallback(
        (item?: CrudItem<L, LP>, isCreate?: boolean) => {
          let pathname = '.';

          if (item) {
            const path = isCreate ? createRedirectPath : updateRedirectPath;
            pathname = typeof path === 'function' ? path(item) : path;
          }
          navigate({ pathname }, { replace: pathname !== '.' });
          refetch();
        },
        // eslint-disable-next-line
        [],
      );

      const renderTableControls = useMemo(() => {
        const canUpdate = !!(useUpdate && useLazyGet && UpdateForm);
        const canDelete = !!useDelete;
        const canView = !!(useGet && ViewComponent);

        if (!(canUpdate || canDelete || canView || renderTableActions))
          return undefined;

        return (row: Item<CrudItem<L, LP>>, index: number) => {
          const defaultActions = !(
            canUpdate ||
            canDelete ||
            canView
          ) ? undefined : (
            <>
              {canView && (
                <TableAction
                  onClick={() => {
                    navigate({ pathname: row.id });
                  }}
                  variant="view"
                />
              )}
              {canUpdate && (
                <TableAction
                  onClick={() => {
                    navigate(`update/${row.id}`);
                  }}
                  variant="edit"
                />
              )}
              {canDelete && (
                <TableAction
                  onClick={() => {
                    navigate(`delete/${row.id}`);
                  }}
                  variant="delete"
                />
              )}
            </>
          );

          return renderTableActions
            ? renderTableActions(row, index, defaultActions)
            : defaultActions;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, []);

      useImperativeHandle(
        ref,
        () => {
          return { refetch };
        },
        // eslint-disable-next-line
        [],
      );

      function renderPart(element: React.ReactNode, p: string) {
        return (variant: 'page' | 'modal') => {
          if (!element) return null;
          if (variant !== formVariant) return null;

          if (variant === 'page') return <Route path={p} element={element} />;

          return <Modal path={p}>{element}</Modal>;
        };
      }

      const renderCreate = renderPart(
        useCreate && CreateForm && (
          <Create
            onClose={() => navigate('.')}
            onDone={(item) => {
              onDone(graphQLResult(item as any), true);
            }}
            api={useCreate}
            Form={CreateForm}
            mutationOptions={mutationOptions}
          />
        ),
        'add',
      );

      const renderUpdate = renderPart(
        useUpdate && useLazyGet && UpdateForm && (
          <Update
            onClose={() => navigate('.')}
            get={useLazyGet}
            api={useUpdate}
            onDone={(item) => {
              onDone(graphQLResult(item as any), false);
            }}
            Form={UpdateForm}
            mutationOptions={mutationOptions}
          />
        ),
        'update/:id',
      );

      const renderView = renderPart(
        useGet && ViewComponent && (
          <View
            api={useGet}
            Component={ViewComponent as any}
            onClose={() => navigate('.')}
          />
        ),
        ':id',
      );

      return (
        <SnackBarProvider>
          <Routes>
            <Route
              path="*"
              element={
                <List
                  canCreate={!!(useCreate && CreateForm)}
                  renderTableActions={renderTableControls}
                  onPageChange={onPageChange}
                  totalPages={Math.ceil(count / limit)}
                  currentPage={
                    offset ? Number(Math.floor(offset / LIMIT)) + 1 : 1
                  }
                  limit={limit}
                  onLimitChange={onLimitChange}
                  data={data}
                  filters={filtersTypes}
                  headers={headers}
                />
              }
            />
            {renderView('page')}
            {renderCreate('page')}
            {renderUpdate('page')}
          </Routes>
          {renderView('modal')}
          {renderCreate('modal')}
          {renderUpdate('modal')}
          {useDelete && (
            <Modal
              fullWidth={false}
              css={{ width: '25rem', height: '20rem', minHeight: 'auto' }}
              path="delete/:id"
            >
              <Delete
                delete={useDelete}
                onDone={onDone}
                onClose={() => navigate('.', { replace: true })}
              />
            </Modal>
          )}
        </SnackBarProvider>
      );
    },
  );

  return Crud;
}
