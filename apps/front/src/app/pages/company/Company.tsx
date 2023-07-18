import { Route, Routes } from 'react-router-dom';

import Page from '@components/layout/Page';
import { Protected } from '@components/ui/Protected';
import { ROLE } from '@libs/auth';

import CompanyDashboard from './Dashboard/Dashboard';

const Company = () => {
  return (
    <Protected roles={[ROLE.COMPANY]}>
      <Page>
        <Routes>
          <Route path="/company/dashboard" element={<CompanyDashboard />} />
        </Routes>
      </Page>
    </Protected>
  );
};

export default Company;
