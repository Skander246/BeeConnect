import { useContext, useState, useEffect } from 'react';

import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import { mutation, query } from '@libs/graphql';
import {
  PENDING_EMPLOYMENTS_QUERY,
  CHANGE_EMPLOYMENT_STATUS_MUTATION,
  REFUSE_EMPLOYMENT_MUTATION,
} from '@libs/requests/lib/employement/documents';
import ApartmentIcon from '@mui/icons-material/Apartment';
import BookOnlineIcon from '@mui/icons-material/BookOnline';
import DeclineIcon from '@mui/icons-material/Cancel';
import DateRangeIcon from '@mui/icons-material/DateRange';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import InventoryIcon from '@mui/icons-material/Inventory';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import { Button } from '@mui/material';
import Modal from '@mui/material/Modal';
import Tooltip from '@mui/material/Tooltip';

const useEmployments = query(PENDING_EMPLOYMENTS_QUERY, [
  'endDate',
  'startDate',
  'approved',
  'company.id',
  'company.name',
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
const EmploymentInformation = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const { data: employments, refetch } = useEmployments();
  const opensnack = useContext(SnackBarContext);

  const [selectedEmployment, setSelectedEmployment] =
    useState<Employment | null>(null);

  const handleOpenModal = (employment: Employment) => {
    setSelectedEmployment(employment);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedEmployment(null);
    setModalOpen(false);
  };
  const [callUpdateStatus] = useUpdateStatus({
    onCompleted: () => {
      opensnack({
        severity: 'success',
        message: `Emplois a été accepter , voici vos emplois en cours `,
      });

      handleCloseModal();
    },
    onError: (error) => {
      opensnack({
        severity: 'error',
        message: error.message,
      });
      console.error('Error updating courier', error);
    },
  });

  useEffect(() => {
    // After the status update, trigger a refetch to update the pending employments data
    if (selectedEmployment) {
      refetch();
    }
    refetch();
    if (employments && employments.pendingEmployments.data.length > 0) {
      employments.pendingEmployments.data.forEach((employment) => {
        const today = new Date();
        const startDate = new Date(employment.startDate || 0);
        console.log(employment, 'hela');

        // if (today > startDate) {
        //   handleRefuseStatus(employment);
        // }
      });
    }
  }, [selectedEmployment, employments, refetch]);

  const [callRefuseStatus] = useRefuseStatus({
    onCompleted: () => {
      opensnack({
        severity: 'info',
        message: `Emplois a été réfuse `,
      });

      handleCloseModal();
    },
    onError: (error) => {
      opensnack({
        severity: 'error',
        message: error.message,
      });
    },
  });
  const formatDate = (timestamp: any) => {
    const date = new Date(timestamp);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const handleUpdateStatus = (data: any) => {
    callUpdateStatus({
      variables: {
        id: data.id,
      },
    });
  };
  const handleRefuseStatus = (data: any) => {
    callRefuseStatus({
      variables: {
        id: data.id,
      },
    });
  };
  return (
    <div
      css={{
        padding: '10px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '40px',
      }}
    >
      {employments && employments.pendingEmployments.data.length > 0 ? (
        employments.pendingEmployments.data.map((employment) => (
          <>
            <div
              key={employment.id}
              css={{
                background: '#FEFEFF',
                color: 'white',
                padding: '4px 8px',
                borderRadius: '5px',
                height: '260px',
                width: '200px',
                fontSize: '12px',
                fontWeight: 'bold',
                boxShadow:
                  'rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset',
              }}
            >
              <div
                css={{
                  display: 'flex',
                  alignItems: 'center',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  fontSize: '15px',
                  color: '#151927',
                  padding: '5px',
                }}
              >
                <span css={{ color: 'grey' }}>Company</span>
                <span>{employment.company.name}</span>
              </div>
              <span
                css={{
                  color: 'black',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '2px 2px 2px 2px',
                  width: 'auto',
                  borderRadius: '10px',
                  marginTop: '4px',
                  background: '#FB6D2C5A',
                  border: '1px solid #EC6A125C',
                }}
              >
                Not approved
              </span>
              <div
                css={{
                  fontSize: '14px',
                  color: 'black',
                }}
              >
                <div
                  css={{
                    display: 'flex',
                    marginTop: '8px',
                    color: 'gray',
                  }}
                >
                  Commence le:
                  <span css={{ color: 'black', marginLeft: '4px' }}>
                    {' '}
                    {formatDate(employment.startDate)}
                  </span>
                </div>
                <div
                  css={{ display: 'flex', marginTop: '10px', color: 'gray' }}
                >
                  se termine :{' '}
                  <span css={{ color: 'black', marginLeft: '4px' }}>
                    {' '}
                    {formatDate(employment.endDate)}
                  </span>
                </div>
              </div>
              <div
                css={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItem: 'center',
                }}
              >
                <div
                  css={{
                    marginTop: '30px',
                    cursor: 'pointer',
                    width: '140px',
                    height: '50px',
                    background: '#f0f8ff',
                    ':hover': {
                      background: '#faebd7',
                    },
                    borderRadius: '20px',
                    display: 'flex',
                    justifyContent: 'center',
                    fontSize: '16px',
                    alignItems: 'center',
                    color: 'black',
                    transition: 'transform 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'scale(1.05)',
                    },
                    boxShadow:
                      ' rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset',
                  }}
                  onClick={() => handleOpenModal(employment)}
                >
                  {' '}
                  <BookOnlineIcon /> Voir détails <BookOnlineIcon />
                </div>
              </div>
            </div>{' '}
          </>
        ))
      ) : (
        <p>Aucun emploi en attente disponible.</p>
      )}
      {/* Modal */}
      <Modal
        css={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          outline: 'none',
          '&:focus': {
            outline: 'none',
            border: '0px', // Also remove the focus outline
          },
        }}
        open={modalOpen}
        onClose={handleCloseModal}
      >
        <div
          css={{
            backgroundColor: '#fff',
            display: 'flex',
            justifyContent: 'center',
            borderRadius: '20px',

            width: '500px',
            height: '400px',
            outline: 'none',
            '&:focus': {
              outline: 'none',
            },
            padding: '20px',
          }}
        >
          <div
            css={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: '90%',
            }}
          >
            {/* Your modal content */}
            <InventoryIcon css={{ color: '#FB6D10' }} />
            <div
              css={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <h3>Voulez-Vous accepter cette emplois ?</h3>
              <span css={{ fontSize: '12px', color: '#878A99' }}>
                En cliquant sur "Accepter", vous confirmez votre acceptation de
                cet emploi.
              </span>
            </div>
            <div
              css={{
                marginTop: '25px',
                width: '102%',
                height: '150px',
                background: '#F8F8F8',
                borderRadius: '20px',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                fontSize: '14px',
              }}
            >
              <div
                css={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingLeft: '45px',
                  paddingRight: '45px',
                }}
              >
                <div
                  css={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                  }}
                >
                  <span
                    css={{
                      display: 'flex',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                      alignItems: 'center',
                    }}
                  >
                    <DateRangeIcon fontSize="small" />
                    Commence le{' '}
                  </span>
                  <span
                    css={{
                      color: '#878A99',
                      fontSize: '12px',
                      display: 'flex',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                      alignItems: 'center',
                      marginTop: '3px',
                    }}
                  >
                    {formatDate(selectedEmployment?.startDate)}
                  </span>{' '}
                </div>
                <div css={{ display: 'flex', flexDirection: 'column' }}>
                  <div
                    css={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                    }}
                  >
                    <span
                      css={{
                        display: 'flex',
                        justifyContent: 'center',
                        fontWeight: 'bold',
                        alignItems: 'center',
                      }}
                    >
                      <EventAvailableIcon fontSize="small" />
                      Se termine le{' '}
                    </span>
                    <span
                      css={{
                        color: '#878A99',
                        fontSize: '12px',
                        display: 'flex',
                        justifyContent: 'center',
                        fontWeight: 'bold',
                        alignItems: 'center',
                        marginTop: '3px',
                      }}
                    >
                      {formatDate(selectedEmployment?.endDate)}
                    </span>{' '}
                  </div>{' '}
                </div>
              </div>
              {/* 2nd ligne */}
              <div
                css={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingLeft: '45px',
                  marginTop: '20px',
                  paddingRight: '45px',
                }}
              >
                <div
                  css={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                  }}
                >
                  <span
                    css={{
                      display: 'flex',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                      alignItems: 'center',
                      gap: '5px',
                    }}
                  >
                    <ApartmentIcon fontSize="small" />
                    <span> Nom de l'entreprise </span>
                  </span>
                  <span
                    css={{
                      color: '#878A99',
                      fontSize: '12px',
                      display: 'flex',
                      fontWeight: 'bold',
                      marginTop: '3px',
                    }}
                  >
                    {selectedEmployment?.company.name}
                  </span>{' '}
                </div>
                <div css={{ display: 'flex', flexDirection: 'column' }}>
                  <div
                    css={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                    }}
                  >
                    <span
                      css={{
                        display: 'flex',
                        justifyContent: 'center',
                        fontWeight: 'bold',
                        alignItems: 'center',
                        gap: '5px',
                      }}
                    >
                      <LocalOfferIcon fontSize="small" />
                      <span> Etat d'emplois </span>
                    </span>
                    <span
                      css={{
                        color: '#878A99',
                        fontSize: '12px',
                        display: 'flex',
                        justifyContent: 'center',
                        fontWeight: 'bold',
                        alignItems: 'center',
                        marginTop: '3px',
                        background: '#FB6D2C5A',
                        padding: '4px 10px 4px 10px',
                        border: '1px solid #EC6A125C',
                        borderRadius: '10px',
                      }}
                    >
                      non approuvé{' '}
                    </span>{' '}
                  </div>{' '}
                </div>
              </div>{' '}
            </div>
            <div css={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              {' '}
              <Button
                variant="outlined"
                sx={{
                  width: '120px',
                  color: 'black',
                  textTransform: 'none',
                  border: '1px solid #FB6D10',
                  background: '#FB6D101A',
                  '&:hover': { backgroundColor: '#FB6D102C' },
                }}
                type="submit"
                onClick={handleCloseModal}
              >
                Annuler
              </Button>{' '}
              <Button
                variant="outlined"
                sx={{
                  width: '120px',
                  color: 'white',
                  textTransform: 'none',
                  border: '1px solid #FE955042',
                  background: '#FB6D10',
                  '&:hover': { backgroundColor: 'green' },
                }}
                type="submit"
                onClick={() => handleUpdateStatus(selectedEmployment)}
              >
                Oui, Accepter
              </Button>
              <Tooltip title="Refuser cette emplois">
                <Button
                  variant="outlined"
                  sx={{
                    width: '10px',
                    color: 'white',
                    textTransform: 'none',
                    border: '1px solid red',
                    background: 'red',
                    '&:hover': { backgroundColor: 'darkred' },
                  }}
                  type="submit"
                  onClick={() => handleRefuseStatus(selectedEmployment)}
                >
                  <DeclineIcon /> {/* Use the DeclineIcon here */}
                </Button>
              </Tooltip>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default EmploymentInformation;
