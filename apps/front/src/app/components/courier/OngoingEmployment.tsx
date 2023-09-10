import { useContext, useState, useEffect } from 'react';

import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import { mutation, query } from '@libs/graphql';
import {
  ON_GOING_EMPLOYMENTS_QUERY,
  CHANGE_EMPLOYMENT_STATUS_MUTATION,
  REFUSE_EMPLOYMENT_MUTATION,
} from '@libs/requests/lib/employement/documents';
import ApartmentIcon from '@mui/icons-material/Apartment';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import BookOnlineIcon from '@mui/icons-material/BookOnline';
import DeclineIcon from '@mui/icons-material/Cancel';
import DateRangeIcon from '@mui/icons-material/DateRange';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import InventoryIcon from '@mui/icons-material/Inventory';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import TroubleshootIcon from '@mui/icons-material/Troubleshoot';
import { IconButton } from '@mui/material';
import { Button } from '@mui/material';
import Modal from '@mui/material/Modal';
import Tooltip from '@mui/material/Tooltip';

const useEmployments = query(ON_GOING_EMPLOYMENTS_QUERY, [
  'endDate',
  'tasks.address',
  'tasks.id',
  'startDate',
  'approved',
  'company.id',
  'company.name',
  'company.commercialName',
  'company.phoneNumber',
  'company.user.email',
  'status',
  'id',
]);

const useUpdateStatus = mutation(CHANGE_EMPLOYMENT_STATUS_MUTATION);
const useRefuseStatus = mutation(REFUSE_EMPLOYMENT_MUTATION);

interface Employment {
  id: string;
  company: {
    name: string;
  };
  approved: boolean;
  startDate: number;
  endDate: number;
}
const OngoingEmployment = () => {
  const { data: employments, refetch } = useEmployments();
  const opensnack = useContext(SnackBarContext);

  useEffect(() => {
    // After the status update, trigger a refetch to update the pending employments data

    refetch();
  }, [refetch]);

  const formatDate = (timestamp: any) => {
    const date = new Date(timestamp);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  return (
    <div
      css={{
        padding: '10px',
        display: 'flex',
        flexDirection: 'column',
        flexWrap: 'wrap',
      }}
    >
      <div css={{ fontWeight: 'bold', fontSize: '17px' }}>
        Informations sur l'emplois
      </div>
      <span
        css={{
          color: '#878A99',
          fontSize: '12px',
        }}
      >
        Découvrez toutes les informations conçernant cette emplois.
      </span>
      <div
        css={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: '50px',
        }}
      >
        <div css={{ display: 'flex', flexDirection: 'column' }}>
          <span
            css={{
              fontWeight: 'bold',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {' '}
            <ApartmentIcon fontSize="small" />
            Nom de l'entreprise
          </span>
          {employments?.onGoingEmployments.data.map((employ) => (
            <span css={{ color: '#EC6A12' }}>
              {employ.company.commercialName}
            </span>
          ))}
        </div>
        <div css={{ display: 'flex', flexDirection: 'column' }}>
          <span
            css={{
              fontWeight: 'bold',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <TroubleshootIcon fontSize="small" /> Emplois-ID
          </span>
          {employments?.onGoingEmployments.data.map((employ) => (
            <span
              css={{
                color: '#878A99',
                fontSize: '13px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                textTransform: 'uppercase',
              }}
            >
              BT-{employ.company.commercialName.slice(0, 2)}
              {employ.company.phoneNumber.slice(-2)}
              {employ.id}
            </span>
          ))}
        </div>
      </div>{' '}
      <div
        css={{
          borderBottom: '1px solid #D9DCE7C7',
          width: '100%',
          marginTop: '40px',
        }}
      ></div>
      <div
        css={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: '50px',
        }}
      >
        <div css={{ display: 'flex', flexDirection: 'column' }}>
          <span
            css={{
              fontWeight: 'bold',
              display: 'flex',
            }}
          >
            {' '}
            <DateRangeIcon fontSize="small" />
            Dates de l'emploi
          </span>
          {employments?.onGoingEmployments.data.map((employ) => (
            <span css={{ color: '#878A99' }}>
              Commence le {formatDate(employ.startDate)} et se termine le{' '}
              {formatDate(employ.endDate)}
            </span>
          ))}
        </div>
      </div>{' '}
      <div
        css={{
          borderBottom: '1px solid #D9DCE7C7',
          width: '100%',
          marginTop: '45px',
        }}
      ></div>
      <div css={{ marginTop: '20px' }}>
        <span
          css={{
            fontWeight: 'bold',
            display: 'flex',
            gap: '4px',
          }}
        >
          {' '}
          <InventoryIcon fontSize="small" />
          Tâches affectées
        </span>
        {employments?.onGoingEmployments.data.map((employ) => (
          <div>
            {employ.tasks ? (
              <div>
                <p>Cliquez sur l'icône pour consulter les tâches affectées.</p>
                <IconButton color="primary" aria-label="View Tasks">
                  <ArrowForwardIcon />
                </IconButton>
              </div>
            ) : (
              <span>Aucune tâche affectée à cet emploi.</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default OngoingEmployment;
