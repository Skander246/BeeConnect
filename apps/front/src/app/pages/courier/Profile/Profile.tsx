import * as React from 'react';
import { useEffect } from 'react';

import CourierInformation from '@components/courier/CourierInformation';
import useUser from '@hooks/useUser';
import { lazyQuery } from '@libs/graphql';
import { COURIER_BY_USER_ID_QUERY } from '@libs/requests/lib/courier/documents';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import HomeIcon from '@mui/icons-material/PermIdentity';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import { Button } from '@mui/material';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}
const useGetCourier = lazyQuery(COURIER_BY_USER_ID_QUERY);

export default function CourierProfile() {
  const [value, setValue] = React.useState(0);
  const [callGetCourier, { data: courierData }] = useGetCourier();

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  const user = useUser();
  useEffect(() => {
    console.log(user?.id, 'wa');

    if (user?.id) {
      callGetCourier({
        variables: {
          userId: user?.id,
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  return (
    <div>
      <div
        css={{
          marginTop: '30px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <img
          src="../../../assets/homeIcon.png"
          css={{ width: '14px', height: '14px' }}
          alt="homeicon"
        />
        <span
          css={{
            marginLeft: '5px',
            color: '#878A99',
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          {' '}
          &gt; &nbsp; Paramétres de compte
        </span>
      </div>
      <div
        css={{
          display: 'flex',
          marginTop: '10px',
          flexDirection: 'column',
        }}
      >
        <span css={{ fontWeight: 'bold', fontSize: '16px' }}>
          Paramétres de compte
        </span>
        <span
          css={{
            marginTop: '5px',

            color: '#878A99',
            fontSize: '12px',
          }}
        >
          Sed ut perspiciatis unde omnis iste nluptatem accustium doloemue
          laudntium
        </span>
      </div>
      <div
        css={{
          display: 'flex',
          marginTop: '30px',
          width: '70%',
        }}
      >
        <Box
          sx={{
            height: '800px',
            width: '100%',

            background: '#F6F6F6',
            border: '1px solid #D9DCE773',
          }}
        >
          <Box sx={{ borderBottom: 1, borderColor: '#D9DCE773' }}>
            <Tabs
              value={value}
              onChange={handleChange}
              aria-label="basic tabs example"
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                '& button': {
                  flex: '1 1 33%',
                  maxWidth: 'none',
                },
              }}
            >
              <Tab
                css={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textTransform: 'none',
                  fontSize: '16px',
                }}
                icon={
                  <HomeIcon
                    css={{
                      marginTop: '4px',
                      marginRight: '5px',
                    }}
                  />
                }
                label="Informations générales"
                {...a11yProps(0)}
              />
              <Tab
                css={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textTransform: 'none',
                  fontSize: '16px',
                }}
                icon={
                  <DirectionsCarIcon
                    css={{
                      marginTop: '4px',
                      marginRight: '5px',
                    }}
                  />
                }
                label="Détails du véhicule"
                {...a11yProps(1)}
              />
              <Tab
                css={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textTransform: 'none',
                  fontSize: '16px',
                }}
                icon={
                  <WorkOutlineIcon
                    css={{
                      marginTop: '4px',
                      marginRight: '5px',
                    }}
                  />
                }
                label="Mes emplois"
                {...a11yProps(2)}
              />
            </Tabs>
          </Box>
          <CustomTabPanel value={value} index={0}>
            <CourierInformation
              firstName={courierData?.courierByUserId.firstName}
              lastName={courierData?.courierByUserId.lastName}
              email={user?.email}
              phoneNumber={courierData?.courierByUserId.phoneNumber}
              disponibility={courierData?.courierByUserId.disponibility}
            />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            wa222{' '}
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
            Item Three
          </CustomTabPanel>
        </Box>
        <div
          css={{
            width: '35%',
            display: 'flex',
            alignItems: 'center',
            height: '340px',
            background: '#151927',
            marginLeft: '20px',
            borderRadius: '20px',
            flexDirection: 'column',
          }}
        >
          <img
            css={{
              width: '170px',
              position: 'relative',
              top: '40px',
              height: '170px',
              background: 'white',
              borderRadius: '20px',
            }}
            src="../../../assets/erajel.png"
            alt="userimg"
          />
          <Button
            variant="contained"
            css={{
              width: '140px',
              height: '40px',
              marginTop: '20px',
              fontSize: '10px',
            }}
          >
            modifier la photo
          </Button>
          <div
            css={{
              marginTop: '20px',
              color: 'white',
              fontSize: '20px',
              fontWeight: 'bold',
            }}
          >
            Skander kahouli
          </div>
          <div
            css={{
              marginTop: '5px',
              color: '#D8D8D8',
              fontSize: '15px',
            }}
          >
            Transporteur
          </div>{' '}
          <div
            css={{
              marginTop: '10px',
            }}
          >
            <img
              src="../../../assets/courierIcon.png"
              css={{ width: '25px', height: '25px' }}
              alt="homeicon"
            />{' '}
          </div>
        </div>{' '}
      </div>
    </div>
  );
}
