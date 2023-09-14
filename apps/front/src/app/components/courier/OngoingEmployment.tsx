import { useContext, useState, useEffect } from 'react';

import Select from '@components/inputs/Select';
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
import CountertopsIcon from '@mui/icons-material/Countertops';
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
  'tasks.quantity',
  'tasks.status',
  'tasks.taskDate',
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
  const [open, setOpen] = useState(false);
  const optionsStatus = [
    { title: 'PENDING', value: 'PENDING' },
    { title: 'REFUSED', value: 'REFUSED' },
    { title: 'ONGOING', value: 'ONGOING' },
    { title: 'COMPLETED', value: 'COMPLETED' },
  ];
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
  const handleOpen = () => {
    setOpen(true);
  };
  const taskStatusLabels = {
    PENDING: 'En attente',
    REFUSED: 'Refusé',
    COMPLETED: 'Terminée',
    ONGOING: 'En cours',
  };

  const handleClose = () => {
    setOpen(false);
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
            Date de l'emploi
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
                <Button
                  variant="contained"
                  color="primary"
                  endIcon={<ArrowForwardIcon />}
                  onClick={handleOpen}
                >
                  Consulter les tâches
                </Button>
              </div>
            ) : (
              <span>Aucune tâche affectée à cet emploi.</span>
            )}
          </div>
        ))}
        <Modal
          open={open}
          onClose={handleClose}
          css={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            css={{
              backgroundColor: '#151927',
              borderRadius: '10px',
              border: '1px solid blue',
              width: '80%',
              height: '400px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              color: 'white',
              gap: '20px',
            }}
          >
            <div
              css={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <Select
                size="small"
                name="status"
                options={
                  optionsStatus.map((s) => ({
                    title: s.title,
                    value: s.value,
                  })) || []
                }
                value={['PENDING']}
                variant="filled"
                css={{ width: '60%', backgroundColor: 'white' }}
              />
              <Button
                variant="outlined"
                startIcon={<LocationOnIcon fontSize="small" />}
                onClick={handleOpen}
                css={{
                  boder: '1px solid #D9DCE7',
                  color: 'white',
                  background: '#383B47',
                  borderRadius: '10px',
                }}
              >
                Utiliser map
              </Button>
            </div>
            {employments?.onGoingEmployments.data.map((employ) => (
              <div>
                {employ.tasks.map((task) => {
                  console.log('Task Status:', task); // Add this line to log taskStatus

                  return (
                    <div
                      css={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginTop: '10px',
                        height: '100px',
                        alignItems: 'center',
                        borderBottom: '0.7px solid #D9D9D966',
                        overflow: 'auto',
                      }}
                    >
                      <div>
                        <img
                          src="../../../../assets/iconOperation.png"
                          alt="iconOp"
                        />{' '}
                        Tâche-ID
                        <p css={{ fontSize: '13px', color: '#878A99' }}>
                          {task.id}
                        </p>
                      </div>
                      <div>
                        <span>
                          <ApartmentIcon fontSize="small" /> Entreprise
                        </span>
                        <p css={{ fontSize: '13px', color: '#878A99' }}>
                          {employ.company.commercialName}
                        </p>
                      </div>
                      <div>
                        <span>
                          <LocationOnIcon fontSize="small" /> Adresse
                        </span>
                        <p css={{ fontSize: '13px', color: '#878A99' }}>
                          {task.address}
                        </p>
                      </div>
                      <div>
                        {' '}
                        <span>
                          <CountertopsIcon fontSize="small" /> Quantité
                        </span>
                        <p css={{ fontSize: '13px', color: '#878A99' }}>
                          {task.quantity}
                        </p>
                      </div>
                      <div>
                        <span>
                          <img
                            src="../../../../assets/doubleBox.png"
                            alt="iconBox"
                            width={20}
                            height={20}
                          />{' '}
                          Date de livraison
                        </span>
                        <p
                          css={{
                            fontSize: '14px',
                          }}
                        >
                          {formatDate(task.taskDate)}
                        </p>
                      </div>{' '}
                      <div>
                        <span>
                          <img
                            src="../../../../assets/doubleBox.png"
                            alt="iconBox"
                            width={20}
                            height={20}
                          />{' '}
                          État de tâche
                        </span>
                        <p
                          css={{
                            paddingRight: '30px',
                            paddingLeft: '30px',
                            background: '#FB6D10',
                            borderRadius: '10px',
                            fontSize: '14px',
                          }}
                        >
                          {taskStatusLabels[task.status]}
                        </p>
                      </div>
                      <div>
                        {' '}
                        <Button
                          variant="outlined"
                          startIcon={<LocationOnIcon fontSize="small" />}
                          onClick={handleOpen}
                          css={{
                            boder: '1px solid #D9DCE7',
                            color: 'white',
                            background: '#383B47',
                            borderRadius: '10px',
                          }}
                        >
                          Utiliser map
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default OngoingEmployment;
