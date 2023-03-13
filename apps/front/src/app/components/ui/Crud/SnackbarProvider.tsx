import { createContext, useCallback, useState } from 'react';

import Alert, { AlertColor } from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';

type OpenSnackbar = (p: { severity: AlertColor; message: string }) => void;

export const SnackBarContext = createContext((() => {
  throw new Error('Component must be wrapped with snackbar provider');
}) as OpenSnackbar);

interface SnackBarProviderProps {
  children?: React.ReactNode | ((open: OpenSnackbar) => React.ReactNode);
}

const SnackBarProvider = ({ children }: SnackBarProviderProps) => {
  const [snackbarProps, setSnackbarProps] = useState({
    open: false,
    severity: 'info' as AlertColor,
    message: '',
  });

  const openSnackbar = useCallback(
    (props: { severity: AlertColor; message: string }) => {
      setSnackbarProps({ ...props, open: true });
    },
    [],
  );

  const handleClose = useCallback(() => {
    setSnackbarProps((props) => ({ ...props, open: false }));
  }, []);

  return (
    <SnackBarContext.Provider value={openSnackbar}>
      {typeof children === 'function' ? children(openSnackbar) : children}
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={snackbarProps.open}
        autoHideDuration={5000}
        onClose={handleClose}
      >
        <Alert
          onClose={handleClose}
          sx={{ maxWidth: '50vw', minHeight: '3.125rem' }}
          severity={snackbarProps.severity}
        >
          {snackbarProps.message}
        </Alert>
      </Snackbar>
    </SnackBarContext.Provider>
  );
};

export default SnackBarProvider;
