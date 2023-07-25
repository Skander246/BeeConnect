import { Route, Routes } from 'react-router-dom';

import Page from '@components/layout/Page';
import SnackBarProvider from '@components/ui/Crud/SnackbarProvider';
import { Protected } from '@components/ui/Protected';
import { ROLE } from '@libs/auth';

import CourierDashboard from './Dashboard/Dashboard';
import CourierProfile from './Profile/Profile';
import VehicleDetails from './Vehicle/Vehicle';

const Courier = () => {
  return (
    <Protected roles={[ROLE.COURIER]}>
      <SnackBarProvider>
        <Page>
          <Routes>
            <Route path="/dashboard" element={<CourierDashboard />} />
            <Route path="/profile" element={<CourierProfile />} />
            <Route path="/vehicleDetails" element={<VehicleDetails />} />
          </Routes>
        </Page>
      </SnackBarProvider>
    </Protected>
  );
};

export default Courier;
