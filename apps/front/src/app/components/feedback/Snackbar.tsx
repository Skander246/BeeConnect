import Alert, { AlertColor } from '@mui/material/Alert';
import MuiSnackbar from '@mui/material/Snackbar';

interface SnackbarProps {
  open: boolean;
  severity?: AlertColor;
  message: string;
  onClose?: () => void;
}

const Snackbar = ({
  open,
  severity = 'info',
  message,
  onClose,
}: SnackbarProps) => {
  return (
    <MuiSnackbar
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      autoHideDuration={5000}
      onClose={onClose}
      open={open}
    >
      <Alert
        onClose={onClose}
        sx={{ maxWidth: '50vw', minHeight: '3.125rem' }}
        severity={severity}
        variant="filled"
      >
        {message}
      </Alert>
    </MuiSnackbar>
  );
};

export default Snackbar;
