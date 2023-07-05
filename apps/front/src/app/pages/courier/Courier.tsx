import { Route, Routes } from 'react-router-dom';

import Page from '@components/layout/Page';
import { Protected } from '@components/ui/Protected';
import { ROLE } from '@libs/auth';

import CourierDashboard from './Dashboard/Dashboard';
import CourierProfile from './Profile/Profile';

const Courier = () => {
  return (
    <Protected roles={[ROLE.COURIER]}>
      <Page>
        <Routes>
          <Route path="/dashboard" element={<CourierDashboard />} />
          <Route path="/profile" element={<CourierProfile />} />
        </Routes>
      </Page>
    </Protected>
  );
};

export default Courier;
