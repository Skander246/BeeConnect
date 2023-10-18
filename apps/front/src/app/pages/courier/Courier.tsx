import { Route, Routes } from 'react-router-dom';

import Page from '@components/layout/Page';
import SnackBarProvider from '@components/ui/Crud/SnackbarProvider';
import { Protected } from '@components/ui/Protected';
import { ROLE } from '@libs/auth';

import CourierDashboard from './Dashboard/Dashboard';
import Employement from './Employement';
import MissionsCourier from './Mission/Mission';
import CourierProfile from './Profile/Profile';
import Reports from './Report/Report';
import SchedulerPage from './Scheduler/Scheduler';
import TaskPage from './Task/Task';
import VehicleDetails from './Vehicle/Vehicle';

const Courier = () => {
  return (
    <Protected roles={[ROLE.COURIER]}>
      <SnackBarProvider>
        <Page>
          <Routes>
            <Route path="/support/*" element={<Reports />} />
            <Route path="/schedule/*" element={<SchedulerPage />} />

            <Route path="/dashboard" element={<CourierDashboard />} />
            <Route path="/profile" element={<CourierProfile />} />
            <Route path="/vehicleDetails/*" element={<VehicleDetails />} />
            <Route path="/missions/*" element={<MissionsCourier />} />

            <Route path="/emplois" element={<Employement />} />
            <Route path="/tasks" element={<TaskPage />} />
          </Routes>
        </Page>
      </SnackBarProvider>
    </Protected>
  );
};

export default Courier;
