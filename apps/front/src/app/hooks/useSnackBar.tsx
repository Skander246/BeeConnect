import { createContext, useCallback, useContext, useState } from 'react';

import Alert, { AlertColor } from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';

type OpenSnackbar = (p: { severity: AlertColor; message: string }) => void;

interface SnackBarProps {
  children: React.ReactNode;
}
interface contextType {
  openSnackbar: OpenSnackbar;
}
export const Context = createContext<contextType | undefined>(undefined);

export default function Provider({ children }: SnackBarProps) {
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
    <Context.Provider value={{ openSnackbar }}>
      {children}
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
    </Context.Provider>
  );
}

export function useSnackBar() {
  const context = useContext(Context);
  if (context === undefined) {
    throw new Error('use snack bar must be used within a Patient Provider');
  }
  return context;
}
