import { useState } from 'react';
import { I18nextProvider } from 'react-i18next';

import i18n from '@config/i18n';
import { mutation } from '@libs/graphql';
import {
  Avatar,
  Button,
  Card,
  FormControl,
  InputLabel,
  MenuItem,
  Modal,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import { Box } from '@mui/system';
const RegisterCourier = () => {
  const [open, setOpen] = useState(false);

  const handleRegister = () => {
    // Handle the registration logic here
    console.log('Registering courier...');
  };

  return (
    <I18nextProvider i18n={i18n}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
        }}
      >
        <Box
          sx={{
            width: '50%',
            height: '100%',
            backgroundImage: "url('../../../assets/logcourier.jpeg')",
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            filter: 'brightness(40%)',
          }}
        ></Box>
        <Box
          sx={{
            width: '50%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: '#F5F5F5',
          }}
        >
          <Typography variant="h4" sx={{ mb: '1.5rem' }}>
            Sign in as Courier
          </Typography>
          <Card
            sx={{
              width: '80%',
              p: '2rem',
              borderRadius: '10px',
              boxShadow: '0 0 10px rgba(0, 0, 0, 0.2)',
              bgcolor: '#fff',
            }}
          >
            <TextField label="Name" fullWidth margin="normal" />
            <TextField label="Email" fullWidth margin="normal" />
            <FormControl fullWidth margin="normal">
              <InputLabel>Country</InputLabel>
              <Select>
                <MenuItem value="usa">USA</MenuItem>
                <MenuItem value="uk">UK</MenuItem>
                <MenuItem value="france">France</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Address"
              fullWidth
              margin="normal"
              multiline
              rows={3}
            />
            <TextField label="Phone" fullWidth margin="normal" />
            <Button
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: '2rem' }}
              onClick={handleRegister}
            >
              Register
            </Button>
          </Card>
          <Typography variant="body2" sx={{ mt: '2rem' }}>
            TermsAndConditions
          </Typography>
        </Box>
      </Box>
    </I18nextProvider>
  );
};
export default RegisterCourier;
