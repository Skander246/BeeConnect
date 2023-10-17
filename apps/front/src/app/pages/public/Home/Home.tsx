import { useState } from 'react';
import { useTranslation, I18nextProvider } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import i18n from '@config/i18n';
import useUser from '@hooks/useUser';
import {
  Avatar,
  Button,
  Card,
  Select,
  MenuItem,
  Modal,
  Typography,
} from '@mui/material';
import { Box } from '@mui/system';

const languages = [
  { code: 'en', label: 'English', icon: '🇺🇸' },
  { code: 'fr', label: 'Français', icon: '🇫🇷' },
  { code: 'es', label: 'Español', icon: '🇪🇸' },
  { code: 'ar', label: 'العربية', icon: '🇸🇦' },
];

const LandingPage = () => {
  const [language, setLanguage] = useState('en');
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState('');
  const navigation = useNavigate();
  const user = useUser();

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleCourierClick = () => {
    setSelectedCard((prevSelectedCard) =>
      prevSelectedCard === 'courier' ? '' : 'courier',
    );
  };

  const handleCompanyClick = () => {
    setSelectedCard((prevSelectedCard) =>
      prevSelectedCard === 'company' ? '' : 'company',
    );
  };
  const handleChange = (event: any) => {
    setLanguage(event.target.value);
    i18n.changeLanguage(event.target.value);
  };

  const handleSignUpClick = () => {
    if (selectedCard) {
      if (selectedCard === 'courier') {
        console.log(selectedCard);

        navigation('/registerCourier');
      } else if (selectedCard === 'company') {
        navigation('/registerCompany');
      }
    }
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
        {' '}
        <Box
          sx={{
            width: '60%',
            height: '100%',
            display: 'flex',
            backgroundImage: "url('../../../assets/rename.jpg')",
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            bgcolor: '#ffffff',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        ></Box>
        <Box
          sx={{
            width: '40%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: '#FB6D10',
          }}
        >
          <div
            css={{
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column',
              width: '90%',
            }}
          >
            <Select
              value={language}
              onChange={handleChange}
              sx={{ position: 'absolute', top: '2rem', right: '4rem' }}
            >
              {languages.map((option) => (
                <MenuItem key={option.code} value={option.code}>
                  {option.icon} {option.label}
                </MenuItem>
              ))}
            </Select>
            <Typography variant="h3" sx={{ color: '#ffffff' }}>
              {t('LandingGreetings')}
            </Typography>
            <Typography variant="h6" sx={{ color: '#ffffff', mt: '1.5rem' }}>
              {t('PlatformDescription')}
            </Typography>
            <ul
              css={{
                color: '#ffffff',
                mt: '1.5rem',
                paddingLeft: '1.5rem',
                listStyleType: 'disc',
              }}
            >
              <li>{t('PlatformSpecifications.FIRST')}</li>
              <li>{t('PlatformSpecifications.SECOND')}</li>
              <li>{t('PlatformSpecifications.THIRD')}</li>
              <li>{t('PlatformSpecifications.FOURTH')}</li>
            </ul>
            <Button
              variant="contained"
              css={{
                fontSize: '1.5rem',
                padding: '1rem 2rem',
                backgroundColor: 'white',
                color: 'black',
                borderRadius: '5px',
                border: 'none',
                cursor: 'pointer',
                marginTop: '1rem',
              }}
              onClick={handleOpen}
            >
              {t('LEARNMORE')}
            </Button>
            <Modal
              open={open}
              onClose={handleClose}
              css={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100vh',
              }}
            >
              <div
                css={{
                  backgroundColor: '#fff',
                  borderRadius: '10px',
                  padding: '10px',
                  maxWidth: '600px',
                  width: '90%',
                  maxHeight: '600px',
                  overflow: 'auto',
                }}
              >
                {' '}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                  }}
                >
                  <Button
                    css={{
                      backgroundColor: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '20px',
                      color: 'red',
                    }}
                    onClick={handleClose}
                  >
                    X
                  </Button>
                </div>
                <Typography variant="h4" align="center">
                  Choisissez votre rôle pour commencer :{' '}
                </Typography>
                <Typography
                  variant="body1"
                  align="center"
                  css={{ marginTop: '16px' }}
                >
                  Rejoignez notre plateforme pour une livraison de colis
                  efficace et fiable service. Découvrez des opportunités
                  d'emploi ou trouvez des coursiers pour votre entreprise.
                </Typography>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                  }}
                >
                  <Card
                    css={{
                      margin: '16px',
                      borderRadius: '10px',
                      width: 'calc(50% - 32px)',
                      height: '240px',
                      position: 'relative',
                      border:
                        selectedCard === 'company'
                          ? '2px solid green'
                          : '2px solid transparent',
                      cursor: 'pointer',
                    }}
                    onClick={handleCompanyClick}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: '100%',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        <div
                          style={{
                            flex: '1',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Avatar
                            alt="Courier Avatar"
                            src="../../../assets/company.png"
                            css={{ width: '90%', height: '90%' }}
                          />
                        </div>
                        <div
                          style={{
                            textAlign: 'center',
                            padding: '12px',
                            color: 'black',
                          }}
                        >
                          <Typography variant="h6">
                            Sign up as a company
                          </Typography>
                        </div>
                      </div>
                    </div>
                  </Card>
                  <Card
                    css={{
                      margin: '16px',
                      borderRadius: '10px',
                      width: 'calc(50% - 32px)',
                      height: '240px',
                      position: 'relative',
                      border:
                        selectedCard === 'courier'
                          ? '2px solid green'
                          : '2px solid transparent',
                      cursor: 'pointer',
                    }}
                    onClick={handleCourierClick}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: '100%',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        <div
                          style={{
                            flex: '1',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Avatar
                            alt="Courier Avatar"
                            src="../../../assets/courier.png"
                            css={{ width: '90%', height: '90%' }}
                          />
                        </div>
                        <div
                          style={{
                            textAlign: 'center',
                            padding: '12px',
                            color: 'black',
                          }}
                        >
                          <Typography variant="h6">
                            Sign up as a Courier
                          </Typography>
                        </div>
                      </div>
                    </div>
                  </Card>{' '}
                  <Button
                    variant="contained"
                    css={{
                      padding: '1rem',
                      background: 'linear-gradient(to right, #FF8C00, #FF4500)',
                      color: '#fff',
                      borderRadius: '8px',
                      border: 'none',
                      cursor: 'pointer',
                      marginTop: '1rem',
                      width: '100%',
                      alignSelf: 'center',
                      '&:hover': {
                        background:
                          'linear-gradient(to right, #FFA500, #FF8C00)',
                      },
                      '&:disabled': {
                        background: '#9e9e9e',
                        cursor: 'not-allowed',
                      },
                    }}
                    onClick={handleSignUpClick}
                    disabled={!selectedCard}
                  >
                    Sign up
                  </Button>
                </div>
              </div>
            </Modal>
          </div>
        </Box>
      </Box>
    </I18nextProvider>
  );
};

export default LandingPage;
