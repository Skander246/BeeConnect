import { Route, Routes } from 'react-router-dom';

import { ThemeProvider, createTheme } from '@mui/material/styles';
import AuthProvider from '@providers/AuthProvider';

import Admin from './admin';
import Company from './company';
import CompanyDashboard from './company/Home/Dashboard/Dashboard';
import Courier from './courier';
import Home from './public/Home/Home';
import Login from './public/Login';
import RegisterCompany from './public/RegisterCompany';
import RegisterCourier from './public/RegisterCourier';
import Users from './Users';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FB6D10',
      light: 'rgb(175, 76, 11)',
      contrastText: '#fff',
    },
    secondary: { main: '#151927', contrastText: '#fff' },
    divider: '#3a3d3d',
    background: { default: '#F9F9F9', paper: '#fff' },
    text: { primary: '#151927', secondary: '#151927' },
    info: { main: '#202124' },
    grey: { 50: '#F6F6F6', 100: '#EAF1FB', 200: '#F6F8FC', 300: '#444746' },
  },
  typography: {
    fontFamily: "'Lato', sans-serif",
  },
});

const Pages = () => {
  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/registerCourier" element={<RegisterCourier />} />
          <Route path="/registerCompany" element={<RegisterCompany />} />
          <Route path="/company/*" element={<Company />} />
          <Route path="/courier/*" element={<Courier />} />

          <Route path="/crud-example" element={<Users />} />
          <Route element={<div>404 not found</div>} />
        </Routes>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default Pages;
