import { Route, Routes } from 'react-router-dom';

import Page from '@components/layout/Page';
import SnackBarProvider from '@components/ui/Crud/SnackbarProvider';
import { Protected } from '@components/ui/Protected';
import { ROLE } from '@libs/auth';

import AgencyPage from './Agency';
import DetailsCourier from './courier/DetailsCourier';
import CompanyDashboard from './Dashboard/Dashboard';
import Employment from './Employment';
import MissionsPage from './Mission/Mission';
import SearchCouriers from './SearchCouriers';

const Company = () => {
  return (
    <Protected roles={[ROLE.COMPANY]}>
      <SnackBarProvider>
        <Page>
          <Routes>
            <Route path="/dashboard/*" element={<CompanyDashboard />} />
            <Route path="/agency/*" element={<AgencyPage />} />
            <Route path="/missions/*" element={<MissionsPage />} />

            <Route path="/couriers/*" element={<SearchCouriers />} />
            <Route path="/employements/*" element={<Employment />} />
            <Route
              path="/couriers/details/:courierId/*"
              element={<DetailsCourier />}
            />
          </Routes>
        </Page>
      </SnackBarProvider>
    </Protected>
  );
};

export default Company;
