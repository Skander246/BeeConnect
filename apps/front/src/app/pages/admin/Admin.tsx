import { Route, Routes } from 'react-router-dom';

import Page from '@components/layout/Page';
import SnackBarProvider from '@components/ui/Crud/SnackbarProvider';
import { Protected } from '@components/ui/Protected';
import { ROLE } from '@libs/auth';

import AdminDashboard from './Dashboard/Dashboard';

const Admin = () => {
  return (
    <Protected roles={[ROLE.ADMIN]}>
      <SnackBarProvider>
        <Page>
          <Routes>
            <Route path="/dashboard/*" element={<AdminDashboard />} />
          </Routes>
        </Page>
      </SnackBarProvider>
    </Protected>
  );
};

export default Admin;
