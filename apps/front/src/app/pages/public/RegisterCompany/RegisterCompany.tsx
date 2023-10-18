import { useForm } from 'react-hook-form';
import { I18nextProvider } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';

import i18n from '@config/i18n';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSnackBar } from '@hooks/useSnackBar';
import { mutation } from '@libs/graphql';
import { REGISTER_COMPANY_MUTATION } from '@libs/requests/lib/auth/documents';
import { Button, Card, TextField, Typography } from '@mui/material';
import { Box } from '@mui/system';

const schema = z
  .object({
    username: z.string().min(3),
    name: z.string().min(5),
    commercialName: z.string().min(5),
    phoneNumber: z.string().min(5),
    password: z.string().min(1),
    email: z.string().min(10),
    adresse: z.string().min(2),
  })
  .required();

const useRegister = mutation(REGISTER_COMPANY_MUTATION);

const RegisterCompany = () => {
  const { openSnackbar } = useSnackBar();
  const navigation = useNavigate();

  const [callRegister] = useRegister({
    onCompleted: () => {
      openSnackbar({
        message: 'your account has been created successfully',
        severity: 'success',
      });
      navigation('/login');
    },
    onError: (error) => {
      openSnackbar({ message: error.message, severity: 'error' });
    },
  });
  const { handleSubmit, register, formState } = useForm({
    defaultValues: {
      username: '',
      password: '',
      name: '',
      commercialName: '',
      phoneNumber: '',
      email: '',
      adresse: '',
    },
    resolver: zodResolver(schema),
  });
  const onSubmit = (variables: {
    username: string;
    password: string;
    name: string;
    commercialName: string;
    phoneNumber: string;
    email: string;
  }) => {
    console.log('Form submitted:', variables);
    callRegister({
      variables: {
        ...variables,
      },
    });
  };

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
            backgroundImage: "url('../../../assets/registerCompany.png')",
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
            S'inscrire en tant qu'entreprise{' '}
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
            <form
              onSubmit={handleSubmit(onSubmit, (e) => {
                console.log(e);
              })}
            >
              <TextField
                {...register('username')}
                label="UserName"
                fullWidth
                margin="normal"
              />
              <TextField
                {...register('commercialName')}
                label="CommercialName"
                fullWidth
                margin="normal"
              />
              <TextField
                {...register('adresse')}
                label="Adresse"
                fullWidth
                margin="normal"
              />
              <TextField
                {...register('phoneNumber')}
                label="Phone"
                fullWidth
                margin="normal"
              />
              <TextField
                {...register('email')}
                label="email"
                fullWidth
                margin="normal"
              />
              <TextField
                {...register('password')}
                label="password"
                type="password"
                fullWidth
                margin="normal"
              />
              <Button
                variant="contained"
                color="primary"
                fullWidth
                sx={{ mt: '2rem' }}
                type="submit"
              >
                Register
              </Button>{' '}
            </form>
          </Card>
          <Typography variant="body2" sx={{ mt: '2rem' }}>
            TermsAndConditions
          </Typography>
        </Box>
      </Box>
    </I18nextProvider>
  );
};
export default RegisterCompany;
