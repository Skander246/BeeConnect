import Page from '@components/layout/Page';
import makeCrud, { CrudFormProps } from '@components/ui/Crud/Crud';
import { Protected } from '@components/ui/Protected';
import { ROLE } from '@libs/auth';
import {
  CREATE_USER_MUTATION,
  USERS_QUERY,
  USER_QUERY,
} from '@libs/requests/user/documents';

const updatePaths = [
  'email',
  'id',
  'username',
  'role',
] satisfies (typeof USER_QUERY._paths)[];

interface UserFormProps
  extends CrudFormProps<typeof USER_QUERY, typeof updatePaths> {
  onSubmit: () => void;
}

// Form type example
const UserForm = ({ item: user, isCreate }: UserFormProps) => {
  return (
    <div>
      <span>Form type {isCreate ? 'create' : 'update'}</span>
      {user && <span>Prev user name {user.username}</span>}
    </div>
  );
};

const Crud = makeCrud({
  List: USERS_QUERY,
  headers: [
    { title: 'ID', key: 'id', dataIndex: 'id' },
    { title: 'Email', key: 'email', dataIndex: 'email' },
    { title: 'Role', key: 'role', dataIndex: 'role' },
  ],
  Get: USER_QUERY,
  Create: CREATE_USER_MUTATION,
  Form: UserForm,
  paths: ['id', 'email', 'role'],
  updatePaths,
});

export default function Users() {
  return (
    <Protected roles={[ROLE.ADMIN]}>
      <Page title="Utilisateurs">
        <Crud />
      </Page>
    </Protected>
  );
}
