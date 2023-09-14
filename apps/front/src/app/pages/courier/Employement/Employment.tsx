import { useState } from 'react';

import EmploymentInformation from '@components/courier/EmploymentDetails';
import OngoingEmployment from '@components/courier/OngoingEmployment';
import { query } from '@libs/graphql';
import {
  ON_GOING_EMPLOYMENTS_QUERY,
  PENDING_EMPLOYMENTS_QUERY,
} from '@libs/requests/lib/employement/documents';
import CancelScheduleSendIcon from '@mui/icons-material/CancelScheduleSend';
import CycloneIcon from '@mui/icons-material/Cyclone';
import DownloadingIcon from '@mui/icons-material/Downloading';
import HistoryIcon from '@mui/icons-material/History';
import PendingIcon from '@mui/icons-material/Pending';
import WorkIcon from '@mui/icons-material/Work';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const useEmploymentsOngoing = query(ON_GOING_EMPLOYMENTS_QUERY, ['id']);
const useEmploymentsPending = query(PENDING_EMPLOYMENTS_QUERY, ['id']);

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
const Employement = () => {
  const [value, setValue] = useState(0);
  const { data: employments, refetch } = useEmploymentsOngoing();
  const { data: employmentsPending } = useEmploymentsPending();

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  return (
    <div>
      <div
        css={{
          marginTop: '30px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <WorkIcon css={{ color: '#FB6D10' }} fontSize="small" />
        <span
          css={{
            marginLeft: '5px',
            color: '#878A99',
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          {' '}
          &gt; &nbsp; Mes emplois
        </span>
      </div>
      <div
        css={{
          display: 'flex',
          marginTop: '10px',
          flexDirection: 'column',
        }}
      >
        <span css={{ fontWeight: 'bold', fontSize: '16px' }}>Mes emplois </span>
        <span
          css={{
            marginTop: '5px',

            color: '#878A99',
            fontSize: '12px',
          }}
        >
          Découvrez vos emplois en cours et passés ici.
        </span>
      </div>
      <div css={{ display: 'flex', marginTop: '20px' }}>
        {' '}
        <Box
          sx={{
            width: '70%',
            height: '700px',
            borderRadius: '20px',
            overflow: 'auto',
            background: 'transparent',
            border: '1px solid grey',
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
                label={
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Badge
                      badgeContent={
                        employmentsPending?.pendingEmployments.data.length
                      }
                      color="secondary"
                      sx={{ marginBottom: '14px', marginRight: '4px' }}
                    ></Badge>
                    <PendingIcon css={{ color: '#efcc00' }} fontSize="small" />
                    <span> Emplois en attente</span>
                  </div>
                }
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
                label={
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <DownloadingIcon
                      css={{
                        marginTop: '5px',
                        marginRight: '5px',
                      }}
                      fontSize="small"
                    />{' '}
                    <span> Emplois en cours</span>
                  </div>
                }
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
                label="Historique des emplois"
                {...a11yProps(2)}
                icon={
                  <HistoryIcon
                    css={{
                      marginTop: '5px',
                      marginRight: '5px',
                    }}
                    fontSize="small"
                  />
                }
              />
            </Tabs>
          </Box>
          <CustomTabPanel value={value} index={0}>
            <EmploymentInformation />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            {employments?.onGoingEmployments.data.length === 0 ? (
              <div>Aucun emploi en cours pour l'instant.</div>
            ) : (
              <OngoingEmployment />
            )}
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
            dsds{' '}
          </CustomTabPanel>
        </Box>
        <div
          css={{
            marginLeft: '20px',
            width: '28%',
            display: 'flex',
            flexDirection: 'column',
            fontSize: '15px',
            gap: '20px',
          }}
        >
          {' '}
          <div
            css={{
              height: '100px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              border: '1px solid grey',
              borderRadius: '20px',
              gap: '8px',
              background: '#151927',
              justifyContent: 'center',
              color: '#FFFFFF',
            }}
          >
            <div css={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <CycloneIcon css={{ color: '#FB6D10' }} fontSize="small" />
              <span>Total des emplois terminés</span>
            </div>{' '}
            <div css={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span css={{ fontWeight: 'bold', fontSize: '20px' }}>25</span>
              <span css={{ color: '#FB6D10' }}>(emplois)</span>
            </div>
          </div>
          <div
            css={{
              height: '100px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              border: '1px solid grey',
              borderRadius: '20px',
              gap: '8px',
              justifyContent: 'center',
            }}
          >
            <div css={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <PendingIcon css={{ color: '#efcc00' }} fontSize="small" />
              <span>Emplois en attente</span>
            </div>{' '}
            <div css={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span css={{ fontWeight: 'bold', fontSize: '20px' }}>25</span>
              <span css={{ color: '#FB6D10' }}>(emplois)</span>
            </div>
          </div>
          <div
            css={{
              height: '100px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              border: '1px solid grey',
              borderRadius: '20px',
              gap: '8px',
              justifyContent: 'center',
            }}
          >
            <div css={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <CancelScheduleSendIcon css={{ color: 'red' }} fontSize="small" />
              <span>Emplois annulés</span>
            </div>{' '}
            <div css={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span css={{ fontWeight: 'bold', fontSize: '20px' }}>25</span>
              <span css={{ color: '#FB6D10' }}>(emplois)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Employement;
