import { Route, Routes } from 'react-router-dom';

import { Protected } from '@components/ui/Protected';
import { ROLE } from '@libs/auth';

import Dashboard from './Dashboard';

const Admin = () => {
  return (
    <Protected roles={[ROLE.ADMIN]}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </Protected>
  );
};

export default Admin;
