import moment from 'moment';
import * as React from 'react';
import { useEffect, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';

import useUser from '@hooks/useUser';
import { query, lazyQuery } from '@libs/graphql';
import { COURIER_BY_USER_ID_QUERY } from '@libs/requests/lib/courier/documents';
import { EMPLOYMENTS_FOR_COURIER_QUERY } from '@libs/requests/lib/employement/documents';
import { TASKS_PER_EMPLOYMENT_QUERY } from '@libs/requests/lib/task/documents';
import ApartmentIcon from '@mui/icons-material/Apartment';
import DeclineIcon from '@mui/icons-material/Cancel';
import DateRangeIcon from '@mui/icons-material/DateRange';
import InventoryIcon from '@mui/icons-material/Inventory';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import { Button, Tooltip } from '@mui/material';
import Modal from '@mui/material/Modal';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const useGetCourier = lazyQuery(COURIER_BY_USER_ID_QUERY);

interface Task {
  start: Date;
  title: string;
  quantity: number;
  status: string;
}
const useEmployments = query(EMPLOYMENTS_FOR_COURIER_QUERY, [
  'id',
  'startDate',
  'endDate',
  'company.commercialName',
]);
const useTasks = query(TASKS_PER_EMPLOYMENT_QUERY, [
  'id',
  'taskDate',
  'employment.company.commercialName',
  'status',
  'quantity',
]);
export default function SchedulerPage() {
  const { data: employments } = useEmployments();

  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<Task | null>(null); // Provide the type here
  const user = useUser();
  const employmentIds =
    employments?.employmentsForCourier.data.map(
      (employment: any) => employment.id,
    ) || [];
  const { data: tasks } = useTasks({
    variables: { employmentId: employmentIds },
  });

  const [callGetCourier, { data: courierData }] = useGetCourier();
  const events = tasks?.tasksPerEmployment.data || [];

  useEffect(() => {
    if (user?.id) {
      callGetCourier({
        variables: {
          userId: user?.id,
        },
      });
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const handleOpenModal = (event: Task) => {
    setSelected(event);
    setModalOpen(true);
  };
  const handleCloseModal = () => {
    setSelected(null);
    setModalOpen(false);
  };

  const localizer = momentLocalizer(moment); // or globalizeLocalizer

  const eventv1 = events.map((e) => ({
    start: new Date(e.taskDate),
    title: e.employment.company.commercialName,
    end: new Date(e.taskDate),
    status: e.status,
    quantity: e.quantity,
  }));

  if (!events) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <Calendar
        defaultView="month"
        localizer={localizer}
        events={eventv1}
        startAccessor="start"
        endAccessor="end"
        onSelectEvent={handleOpenModal}
      />
      <Modal
        css={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          outline: 'none',
          '&:focus': {
            outline: 'none',
            border: '0px',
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
                    {selected && selected.start
                      ? moment(selected.start).format('YYYY-MM-DD')
                      : 'N/A'}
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
                      <span> Quantité </span>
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

                        borderRadius: '10px',
                      }}
                    >
                      {selected?.quantity}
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
                    {selected?.title}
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
                        background: '#FB6D2C5A',
                        padding: '4px 10px 4px 10px',
                        border: '1px solid #EC6A125C',
                        borderRadius: '10px',
                      }}
                    >
                      {selected?.status}
                    </span>{' '}
                  </div>{' '}
                </div>
              </div>{' '}
            </div>
            <div css={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <Tooltip title="Fermer">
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
                  onClick={handleCloseModal}
                >
                  <DeclineIcon />
                </Button>
              </Tooltip>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
