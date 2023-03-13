import { Navigate } from 'react-router-dom';

import { Protected } from '@components/ui/Protected';
import { ROLE } from '@libs/auth';

export default function Home() {
  return (
    <Protected roles={[ROLE.ALL]}>
      {(user) => <Navigate replace to={user.role.toLowerCase()} />}
    </Protected>
  );
}
