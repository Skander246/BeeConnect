import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { z } from 'zod';

import Submit from '@components/inputs/Submit';
import { AUTH_PATHS } from '@config/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import useAuth from '@hooks/useAuth';
import useUser from '@hooks/useUser';
import { mutation } from '@libs/graphql';
import { LOGIN_MUTATION } from '@libs/requests/lib/auth/documents';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import { useTheme } from '@mui/material/styles';
import TextField from '@mui/material/TextField';

import Snackbar from '../../../components/feedback/Snackbar';

const useLogin = mutation(LOGIN_MUTATION, AUTH_PATHS);

const schema = z
  .object({
    username: z.string().min(3),
    password: z.string().min(1),
  })
  .required();

export default function Login() {
  const { palette } = useTheme();
  const [params] = useSearchParams();
  const user = useUser();
  const { t } = useTranslation();

  const { handleSubmit, register, formState } = useForm({
    defaultValues: { username: '', password: '', stayConnected: true },
    resolver: zodResolver(schema),
  });

  const [error, setError] = useState('');
  const [errorOpen, setErrorOpen] = useState(false);

  const [login] = useAuth({
    useMutation: useLogin,
    options: {
      onError: (e) => {
        setErrorOpen(true);
        setError(e.message);
      },
    },
  });

  const onSubmit = (variables: { username: string; password: string }) => {
    login({ variables: variables });
  };

  if (user?.role === 'COMPANY') {
    return <Navigate to={params.get('from') || '/company/couriers'} replace />;
  }
  if (user?.role === 'COURIER') {
    return <Navigate to={params.get('from') || '/courier/dashboard'} replace />;
  }
  if (user?.role === 'ADMIN') {
    return <Navigate to={params.get('from') || '/admin/dashboard'} replace />;
  }
  return (
    <div
      css={{
        display: 'flex',
        height: '100vh',
      }}
    >
      <div
        css={{
          height: '100%',
          width: '50%',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          backgroundColor: '#141724',
        }}
      >
        <img
          alt=""
          src="../../../../assets/bg-login.png"
          css={{
            height: '100%',
          }}
        />
        <div
          css={{
            paddingTop: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
            justifyContent: 'center',
            position: 'absolute',
            top: 30,
          }}
        >
          <img src="../../../../assets/Colis.png" alt="orange_cube" />
          <h1
            css={{
              fontSize: 38,
              color: '#fff',
            }}
          >
            Linking Delivery System
          </h1>
        </div>
      </div>

      <div
        css={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          position: 'relative',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <h1
          className="font-bold mb-4"
          css={{
            fontSize: 40,
            fontWeight: 'bold',
            marginBottom: 12,
          }}
        >
          {t('LOGIN.CONNECTION')}
        </h1>
        <form
          onSubmit={handleSubmit(onSubmit)}
          css={{
            maxWidth: 500,
            width: '100%',
          }}
        >
          <div
            css={{
              display: 'flex',
              flexDirection: 'column',
              margin: '40px 0px',
            }}
          >
            <TextField
              {...register('username')}
              id="outlined-basic"
              label={t('LOGIN.INPUT_USERNAME_LABEL')}
              variant="outlined"
              placeholder="user@gmail.com"
              type="text"
              error={!!formState.errors.username?.message}
              helperText={formState.errors.username?.message}
              css={{
                position: 'relative',
              }}
              FormHelperTextProps={{
                sx: {
                  position: 'absolute',
                  bottom: -24,
                },
              }}
            />
          </div>
          <div
            css={{
              display: 'flex',
              flexDirection: 'column',
              margin: '40px 0px',
              height: 79,
            }}
          >
            <TextField
              {...register('password')}
              type="password"
              label={t('LOGIN.INPUT_PASSWORD_LABEL')}
              variant="outlined"
              placeholder="********"
              error={!!formState.errors.password?.message}
              helperText={formState.errors.password?.message}
              FormHelperTextProps={{
                sx: {
                  position: 'absolute',
                  bottom: -24,
                },
              }}
            />
          </div>
          <div
            css={{
              display: 'flex',
              marginTop: 12,
            }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  defaultChecked
                  inputProps={{ 'aria-label': 'controlled' }}
                />
              }
              label={t('LOGIN.REMEMBER_ME')}
            />
          </div>
          <div
            css={{
              display: 'flex',
              flexDirection: 'column',
              marginTop: 20,
            }}
          >
            <Submit type="submit"> {t('LOGIN.BTN_LOGIN')}</Submit>
          </div>
        </form>
        <Link
          to="/forgot-password"
          css={{
            maxWidth: 500,
            width: '100%',
            marginTop: '1rem',
            cursor: 'pointer',
            ':hover': {
              color: palette.grey[800],
              textDecoration: 'underline',
            },
          }}
        >
          Forgot your password?
        </Link>
        <p
          css={{
            color: palette.text.primary,
            fontSize: 16,
            textAlign: 'center',
            position: 'absolute',
            bottom: 30,
            textDecoration: 'underline',
            cursor: 'pointer',
          }}
        >
          {t('LOGIN.NEED_HELP')}
        </p>
      </div>
      <Snackbar
        onClose={() => setErrorOpen(false)}
        severity="error"
        message={error}
        open={errorOpen}
      />
    </div>
  );
}
