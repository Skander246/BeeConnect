import { Route, Routes } from 'react-router-dom';

import Page from '@components/layout/Page';
import SnackBarProvider from '@components/ui/Crud/SnackbarProvider';
import { Protected } from '@components/ui/Protected';
import { ROLE } from '@libs/auth';

import CompanyPage from './Company/Company';
import AdminDashboard from './Dashboard/Dashboard';
import ReportPage from './report/Report';
import ReportCategoryPage from './ReportCategory';
import ReportTypePage from './ReportType/ReportType';

const Admin = () => {
  return (
    <Protected roles={[ROLE.ADMIN]}>
      <SnackBarProvider>
        <Page>
          <Routes>
            <Route path="/dashboard/*" element={<AdminDashboard />} />
            <Route path="/companies/*" element={<CompanyPage />} />
            <Route path="/report/category/*" element={<ReportCategoryPage />} />
            <Route path="/report/category/*" element={<ReportCategoryPage />} />
            <Route path="/reports/*" element={<ReportPage />} />

            <Route path="/report/type/*" element={<ReportTypePage />} />
          </Routes>
        </Page>
      </SnackBarProvider>
    </Protected>
  );
};

export default Admin;
