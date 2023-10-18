import { formatISO, parseISO } from 'date-fns';
import { useContext, useState } from 'react';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import useUser from '@hooks/useUser';
import { mutation, query } from '@libs/graphql';
import { COURIERS_QUERY } from '@libs/requests/courier/documents';
import { CREATE_EMPLOYMENT_MUTATION } from '@libs/requests/employement/documents';
import { GOVERNORATES_QUERY } from '@libs/requests/governorate/documents';
import { COMPANY_BY_USER_ID_QUERY } from '@libs/requests/lib/company/documents';
import { CREATE_MISSION_MUTATION } from '@libs/requests/mission/documents';
import CloseIcon from '@mui/icons-material/Close';
import ElectricRickshawIcon from '@mui/icons-material/ElectricRickshaw';
import LabelImportantIcon from '@mui/icons-material/LabelImportant';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
import { Button, Rating, Modal, TextField } from '@mui/material';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

interface GovernorateType {
  id: number;
  name: string;
  couriers: any[];
}
const useGetCompany = query(COMPANY_BY_USER_ID_QUERY, [
  'id',
  'commercialName',
  'employments.endDate',
  'employments.startDate',
  'employments.courier.id',
  'employments.courierId',
]);
const useGovernorates = query(GOVERNORATES_QUERY, [
  'name',
  'id',
  'couriers.id',
  'couriers.firstName',
  'couriers.lastName',
  'couriers.disponibility',
  'couriers.phoneNumber',
  'couriers.workingDays',
  'couriers.totalRating',
  'couriers.employments.companyId',
  'couriers.employments.status',
]);
const useCouriers = query(COURIERS_QUERY, [
  'firstName',
  'id',
  'lastName',
  'disponibility',
  'phoneNumber',
  'workingDays',
  'employments.company.id',
  'employments.status',
  'totalRating',
]);
const createEmployement = mutation(CREATE_EMPLOYMENT_MUTATION);
const createMission = mutation(CREATE_MISSION_MUTATION);

const SearchCouriers = () => {
  const opensnack = useContext(SnackBarContext);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      date: '',
      longitude: 0,
      latitude: 0,
      description: '',
      quantity: 0,
      address: '',
      courierId: '',
      companyId: '',
    },
  });
  const { data: govs } = useGovernorates({
    fetchPolicy: 'network-only',
  });
  const user = useUser();
  const { data: companyData } = useGetCompany({
    variables: { userId: user?.id as string },
  });
  const navigate = useNavigate();

  const { data: couriers } = useCouriers({
    fetchPolicy: 'network-only',
  });
  const open = useContext(SnackBarContext);
  const [idCourier, setIdCourier] = useState(0);
  const [callCreateEmployemnt] = createEmployement({
    onCompleted: () => {
      open({
        severity: 'success',
        message: `courrier a été confirmer`,
      });
    },
    onError: (error) => {
      open({
        severity: 'error',
        message: error.message,
      });
    },
  });
  const [callCreateMission] = createMission({
    onCompleted: () => {
      open({
        severity: 'success',
        message: `courrier a été affecter pour une mission`,
      });
    },
    onError: (error) => {
      open({
        severity: 'error',
        message: error.message,
      });
    },
  });

  const handleCreateMission = (data: any, id: any) => {
    const dateMission = parseISO(data.date);
    setIdCourier(id);
    console.log(idCourier, 'setcourier');

    callCreateMission({
      variables: {
        description: data.description,
        longitude: 0,
        latitude: 0,
        quantity: parseInt(data.quantity),
        address: data.address,
        date: formatISO(dateMission),
        courierId: idCourier as any,
        companyId: companyData?.companyByUserId.id as any,
      },
    });
    handleCloseStepper();
  };
  const [selectedGovernorate, setSelectedGovernorate] =
    useState<GovernorateType | null>(null);
  const [clickedGovernorate, setClickedGovernorate] = useState(false);
  const [clickedGovernorateId, setClickedGovernorateId] = useState('');
  const [clickedAllCouriers, SetclickedAllCouriers] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [openStepper, setOpenStepper] = useState(false);

  const sortedGovernorates = govs?.governorates.data.slice().sort((a, b) => {
    return b.couriers.length - a.couriers.length;
  });
  console.log(selectedGovernorate?.couriers, 'tt');

  const handleGovernorateClick = (governorate: any) => {
    setSelectedGovernorate(governorate);
    setClickedGovernorate(true);
    setClickedGovernorateId(governorate.id);
    SetclickedAllCouriers(false);
  };
  const handleAllClick = () => {
    setClickedGovernorate(false);
    SetclickedAllCouriers(true);
    setSelectedGovernorate(null);
    setClickedGovernorateId('');
  };
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleCloseStepper = () => {
    setOpenStepper(false);
    setIdCourier(0);
  };
  const handleOpenStepper = (id: any) => {
    setOpenStepper(true);
  };
  const handleOpenModal = (id: any) => {
    setIdCourier(id);
    setOpenModal(true);
  };
  const handleCloseModal = () => {
    setOpenModal(false);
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
          &gt; &nbsp; Rechercher des courriers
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
          Rechercher des courriers{' '}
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
      <div css={{ display: 'flex', width: '100%', marginTop: '20px' }}>
        <div
          css={{
            height: 'auto',
            maxHeight: '500px',
            overflow: 'auto',
            width: '20%',
            borderRadius: '10px',
            border: '1px solid #D9DCE7CC',
          }}
        >
          <div css={{ display: 'flex', flexDirection: 'column' }}>
            <div
              css={{
                display: 'flex',
                justifyContent: 'center',
                borderBottom: '1.5px solid #D9DCE7C7',
              }}
            >
              <h4>Listes des courriers</h4>
            </div>
            <div
              css={{ padding: '10px', fontSize: '16px' }}
              onClick={() => handleAllClick()}
            >
              <div
                css={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '10px',
                  alignItems: 'center',
                  cursor: 'pointer',
                  height: '40px',
                  border: '1px solid #D9DCE7CC',
                  borderRadius: '10px',
                  backgroundColor: clickedAllCouriers
                    ? '#FB6D101A'
                    : 'transparent',
                }}
              >
                <span>Tous les courriers</span>
                <div
                  css={{
                    borderRadius: '50%',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    border: '1px solid #15192717',
                    width: '33px',
                    background: '#EC6A12',
                    height: '33px',
                  }}
                >
                  {couriers?.couriers.count}
                </div>
              </div>
            </div>
            {sortedGovernorates?.map((e) => (
              <div
                key={e.id}
                css={{
                  padding: '10px',
                  fontSize: '14px',
                }}
                onClick={() => handleGovernorateClick(e)}
              >
                <div
                  css={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '10px',
                    alignItems: 'center',
                    cursor: 'pointer',
                    height: '40px',
                    border: '1px solid #D9DCE7CC',
                    borderRadius: '10px',
                    backgroundColor:
                      clickedGovernorateId === e.id
                        ? '#FB6D101A'
                        : 'transparent',
                  }}
                >
                  <span>{e.name}</span>
                  <div
                    css={{
                      borderRadius: '50%',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      border: '1px solid #15192717',
                      width: '33px',
                      background: '#1519270D',
                      height: '33px',
                    }}
                  >
                    {e.couriers.length}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div
          css={{
            marginLeft: '20px',
            height: '500px',
            borderRadius: '10px',
            overflow: 'auto',
            width: '70%',
            border: '1px solid #1519271A',
          }}
        >
          <div>
            {clickedGovernorate ? (
              selectedGovernorate && (
                <div>
                  <div
                    css={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '20px',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div css={{ display: 'flex', alignItems: 'center' }}>
                      <LabelImportantIcon
                        sx={{ color: '#FB6D10' }}
                        fontSize="small"
                      />
                      <p>Courriers pour {selectedGovernorate.name}: </p>
                    </div>
                    <div css={{ display: 'flex', alignItems: 'center' }}>
                      {' '}
                      <p css={{ color: 'grey', fontSize: '14px' }}> Filtrer</p>
                      <IconButton onClick={handleClick}>
                        <MoreVertIcon
                          sx={{ color: '#151927', cursor: 'pointer' }}
                        />{' '}
                      </IconButton>
                      <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={handleClose}
                      >
                        <MenuItem onClick={handleClose}>Filter 1</MenuItem>
                        <MenuItem onClick={handleClose}>Filter 2</MenuItem>
                        <MenuItem onClick={handleClose}>Filter 3</MenuItem>
                        {/* Add more menu items as needed */}
                      </Menu>
                    </div>
                  </div>
                  {selectedGovernorate.couriers.length === 0 ? (
                    <div
                      css={{
                        marginTop: '10px',
                        color: '#878A99',
                        fontSize: '12px',
                      }}
                    >
                      Aucun courrier disponible dans cette région.
                    </div>
                  ) : (
                    selectedGovernorate.couriers.map((courier) => (
                      <div
                        key={courier.id}
                        css={{
                          padding: '5px 10px 5px 10px',
                        }}
                      >
                        <Accordion
                          sx={{
                            backgroundColor: 'transparent !important',
                            boxShadow: 'none',
                          }}
                        >
                          <AccordionSummary
                            onClick={(event) => {
                              // Prevent the Accordion from toggling when clicking on the header
                              event.stopPropagation();
                            }}
                          >
                            <div
                              key={courier.id}
                              css={{
                                display: 'flex',
                                padding: '10px',
                                alignItems: 'center',
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                width: '100%',
                                height: '70px',
                                border: '1px solid #1519271A',
                                borderRadius: '10px',
                                fontSize: '14px',
                              }}
                            >
                              <div
                                css={{
                                  display: 'flex',
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  color: '#454959',
                                  width: '21.25%',
                                }}
                              >
                                <PersonIcon
                                  sx={{
                                    marginRight: '0.5rem',
                                    fontSize: '20px',
                                    color: '#FB6D10',
                                  }}
                                />{' '}
                                <span>
                                  {courier.firstName}&nbsp;
                                  {courier.lastName}{' '}
                                </span>
                              </div>
                              <div
                                css={{
                                  display: 'flex',
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  color: '#454959',
                                  width: '21.25%',
                                }}
                              >
                                {courier.employments?.some(
                                  (employment: any) =>
                                    employment.status === 'ONGOING',
                                ) ? (
                                  <span
                                    css={{
                                      background: 'orange',
                                      padding: '3px 15px 3px 15px',
                                      borderRadius: '20% / 50%',
                                      border: '1px solid #BED2D6',
                                    }}
                                  >
                                    En service
                                  </span>
                                ) : (
                                  <span
                                    css={{
                                      background: courier.disponibility
                                        ? '#5B56DC1A'
                                        : '#FB6D101A',
                                      padding: '3px 15px 3px 15px',
                                      borderRadius: '20% / 50%',
                                      border: '1px solid #EC6A125C',
                                    }}
                                  >
                                    {courier.disponibility
                                      ? 'Disponible'
                                      : 'Hors service'}
                                  </span>
                                )}
                              </div>
                              <div
                                css={{
                                  display: 'flex',
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  color: '#454959',
                                  width: '21.25%',
                                }}
                              >
                                <PhoneIcon
                                  sx={{
                                    marginRight: '0.5rem',
                                    fontSize: '20px',
                                  }}
                                />
                                +216 {courier.phoneNumber}
                              </div>
                              <div
                                css={{
                                  display: 'flex',
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  color: '#454959',
                                  width: '21.25%',
                                  justifyContent: 'center',
                                }}
                              >
                                {courier.firstName}
                              </div>
                              <div
                                css={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  color: '#454959',
                                  width: '15%',
                                }}
                              >
                                {courier.disponibility ? (
                                  <Button
                                    variant="contained"
                                    css={{
                                      width: '105px',
                                      background: '#D9D9D966',
                                      border: '1px solid #D9DCE7',
                                      height: '38px',
                                      borderRadius: '10px',
                                      color: '#151927',
                                      fontSize: '11px',
                                    }}
                                    onClick={(event) => {
                                      handleOpenModal(courier.id);

                                      event.stopPropagation();
                                    }}
                                  >
                                    Assigne
                                  </Button>
                                ) : (
                                  <Button
                                    variant="contained"
                                    css={{
                                      width: '105px',
                                      background: '#F2F3F8', // Change the background color
                                      border: '1px solid #D9DCE7',
                                      height: '38px',
                                      borderRadius: '10px',
                                      color: '#BED2D6', // Change the color for disabled state
                                      fontSize: '11px',
                                      cursor: 'not-allowed', // Change cursor for disabled state
                                    }}
                                    disabled
                                  >
                                    Indisponible
                                  </Button>
                                )}
                              </div>
                            </div>
                          </AccordionSummary>
                          <AccordionDetails>
                            <div
                              css={{
                                background: '#151927',
                                borderRadius: ' 0% 0% 10px 10px',
                                height: '100px',
                                marginTop: '-32px',
                                color: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                flexDirection: 'row',
                                padding: '10px',
                                fontSize: '13px',
                              }}
                            >
                              <div
                                css={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  flexDirection: 'column',
                                }}
                              >
                                <span css={{ fontWeight: 'bold' }}>
                                  Rating:
                                </span>
                                <Rating
                                  name="courier-rating"
                                  value={3.5}
                                  readOnly
                                  size="small"
                                  precision={0.5}
                                  sx={{
                                    marginLeft: '5px',
                                  }}
                                />
                              </div>
                              <div>
                                <span>Jours de travail:</span>
                                {courier.workingDays.length > 0 ? (
                                  <p css={{ color: '#878A99' }}>
                                    {courier.workingDays.join(', ')}
                                  </p>
                                ) : (
                                  <p css={{ color: '#878A99' }}>
                                    Aucun jour de travail sélectionné.
                                  </p>
                                )}
                              </div>

                              <div>
                                <span>Total missions :</span>

                                <p css={{ color: '#878A99' }}>1200</p>
                              </div>
                              <div>
                                <Button
                                  variant="contained"
                                  css={{
                                    width: '105px',
                                    background: '#D9D9D966',
                                    border: '1px solid #D9DCE7',
                                    height: '25px',
                                    borderRadius: '10px',
                                    color: '#151927',
                                    fontSize: '11px',
                                  }}
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    navigate(
                                      `/company/couriers/details/${courier.id}`,
                                    );
                                  }}
                                >
                                  Voir plus
                                </Button>
                              </div>
                              <Modal
                                open={openModal}
                                onClose={handleCloseModal}
                                css={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                <div
                                  css={{
                                    backgroundColor: '#fff',
                                    borderRadius: '10px',
                                    width: '600px',
                                    height: '220px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                  }}
                                >
                                  {' '}
                                  <div
                                    css={{
                                      display: 'flex',
                                      justifyContent: 'flex-end',
                                      marginRight: '0px',
                                    }}
                                  >
                                    <IconButton
                                      aria-label="close"
                                      onClick={handleCloseModal}
                                      size="small"
                                    >
                                      <CloseIcon css={{ color: '#FB6D10' }} />
                                    </IconButton>
                                  </div>
                                  <div
                                    css={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      padding: '20px',
                                      justifyContent: 'center',
                                      alignItems: 'center',
                                    }}
                                  >
                                    <div>
                                      <ElectricRickshawIcon
                                        sx={{
                                          color: '#FB6D10',
                                          fontSize: '35px',
                                        }}
                                      />
                                    </div>
                                    <div
                                      css={{
                                        color: 'black',
                                        fontSize: '18px',
                                        fontWeight: 'bold',
                                      }}
                                    >
                                      Voulez-Vous Réellement Affecter ce
                                      courrier ?
                                    </div>
                                    <div css={{ display: 'flex', gap: '10px' }}>
                                      <Button
                                        variant="contained"
                                        css={{
                                          width: '105px',
                                          background: '#FB6D101A',
                                          border: '1px solid #1519271A',
                                          height: '38px',
                                          borderRadius: '10px',
                                          color: '#151927',
                                          fontSize: '11px',
                                          marginTop: '20px',
                                        }}
                                        onClick={() => {
                                          handleCloseModal();
                                        }}
                                      >
                                        Annuler
                                      </Button>
                                      <Button
                                        variant="contained"
                                        css={{
                                          width: '105px',
                                          background: '#FB6D10',
                                          border: '1px solid #FE955042',
                                          height: '38px',
                                          borderRadius: '10px',
                                          color: '#151927',
                                          fontSize: '11px',
                                          marginTop: '20px',
                                        }}
                                        onClick={() => {
                                          callCreateEmployemnt({
                                            variables: {
                                              courierId: courier.id,
                                              companyId: companyData
                                                ?.companyByUserId.id as any,
                                              endDate: '2023-10-30T08:00:00Z',
                                              startDate: '2023-10-15T08:00:00Z',
                                            },
                                          });
                                        }}
                                      >
                                        Affecter
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              </Modal>
                              <Modal
                                open={openStepper}
                                onClose={handleCloseStepper}
                                css={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                <div
                                  css={{
                                    backgroundColor: '#fff',
                                    borderRadius: '10px',
                                    width: '600px',
                                    height: '220px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                  }}
                                ></div>
                              </Modal>
                            </div>
                          </AccordionDetails>
                        </Accordion>
                      </div>
                    ))
                  )}
                </div>
              )
            ) : (
              //2nd accordion
              <div>
                <div
                  css={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '20px',
                    justifyContent: 'space-between',
                  }}
                >
                  <div css={{ display: 'flex', alignItems: 'center' }}>
                    <LabelImportantIcon
                      sx={{ color: '#FB6D10' }}
                      fontSize="small"
                    />
                    <p> All Couriers:</p>
                  </div>
                  <div css={{ display: 'flex', alignItems: 'center' }}>
                    {' '}
                    <p css={{ color: 'grey', fontSize: '14px' }}> Filtrer</p>
                    <IconButton onClick={handleClick}>
                      <MoreVertIcon
                        sx={{ color: '#151927', cursor: 'pointer' }}
                      />{' '}
                    </IconButton>
                    <Menu
                      anchorEl={anchorEl}
                      open={Boolean(anchorEl)}
                      onClose={handleClose}
                    >
                      <MenuItem onClick={handleClose}>Filter 1</MenuItem>
                      <MenuItem onClick={handleClose}>Filter 2</MenuItem>
                      <MenuItem onClick={handleClose}>Filter 3</MenuItem>
                      {/* Add more menu items as needed */}
                    </Menu>
                  </div>
                </div>

                {couriers?.couriers.data.map((courier) => (
                  <div
                    key={courier.id}
                    css={{
                      padding: '5px 10px 5px 10px',
                    }}
                  >
                    <Accordion
                      sx={{
                        backgroundColor: 'transparent !important',
                        boxShadow: 'none',
                      }}
                    >
                      <AccordionSummary
                        onClick={(event) => {
                          // Prevent the Accordion from toggling when clicking on the header
                          event.stopPropagation();
                        }}
                      >
                        <div
                          key={courier.id}
                          css={{
                            display: 'flex',
                            padding: '10px',
                            alignItems: 'center',
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            width: '100%',
                            height: '70px',
                            border: '1px solid #1519271A',
                            borderRadius: '10px',
                            fontSize: '14px',
                          }}
                        >
                          <div
                            css={{
                              display: 'flex',
                              flexDirection: 'row',
                              alignItems: 'center',
                              color: '#454959',
                              width: '21.25%',
                            }}
                          >
                            <PersonIcon
                              sx={{
                                marginRight: '0.5rem',
                                fontSize: '20px',
                                color: '#FB6D10',
                              }}
                            />{' '}
                            <span>
                              {courier.firstName}&nbsp;
                              {courier.lastName}{' '}
                            </span>
                          </div>
                          <div
                            css={{
                              display: 'flex',
                              flexDirection: 'row',
                              alignItems: 'center',
                              color: '#454959',
                              width: '21.25%',
                            }}
                          >
                            {courier.employments.some(
                              (employment) => employment.status === 'ONGOING',
                            ) ? (
                              <span
                                css={{
                                  background: 'orange',
                                  padding: '3px 15px 3px 15px',
                                  borderRadius: '20% / 50%',
                                  border: '1px solid #BED2D6',
                                }}
                              >
                                En service
                              </span>
                            ) : (
                              <span
                                css={{
                                  background: courier.disponibility
                                    ? '#5B56DC1A'
                                    : '#FB6D101A',
                                  padding: '3px 15px 3px 15px',
                                  borderRadius: '20% / 50%',
                                  border: '1px solid #EC6A125C',
                                }}
                              >
                                {courier.disponibility
                                  ? 'Disponible'
                                  : 'Hors service'}
                              </span>
                            )}
                          </div>
                          <div
                            css={{
                              display: 'flex',
                              flexDirection: 'row',
                              alignItems: 'center',
                              color: '#454959',
                              width: '21.25%',
                            }}
                          >
                            <PhoneIcon
                              sx={{
                                marginRight: '0.5rem',
                                fontSize: '20px',
                              }}
                            />
                            +216 {courier.phoneNumber}
                          </div>
                          <div
                            css={{
                              display: 'flex',
                              flexDirection: 'row',
                              alignItems: 'center',
                              color: '#454959',
                              width: '21.25%',
                              justifyContent: 'center',
                            }}
                          >
                            {courier.firstName}
                          </div>
                          <div
                            css={{
                              display: 'flex',
                              alignItems: 'center',
                              color: '#454959',
                              width: '15%',
                              zIndex: '99',
                            }}
                          >
                            {courier.disponibility ? (
                              <Button
                                variant="contained"
                                css={{
                                  width: '105px',
                                  background: '#D9D9D966',
                                  border: '1px solid #D9DCE7',
                                  height: '38px',
                                  borderRadius: '10px',
                                  color: '#151927',
                                  fontSize: '11px',
                                }}
                                onClick={(event) => {
                                  event.stopPropagation();

                                  handleOpenModal(courier.id);
                                }}
                              >
                                Affecter
                              </Button>
                            ) : (
                              <Button
                                variant="contained"
                                css={{
                                  width: '105px',
                                  background: '#F2F3F8', // Change the background color
                                  border: '1px solid #D9DCE7',
                                  height: '38px',
                                  borderRadius: '10px',
                                  color: '#BED2D6', // Change the color for disabled state
                                  fontSize: '11px',
                                  cursor: 'not-allowed', // Change cursor for disabled state
                                }}
                                disabled
                              >
                                Indisponible
                              </Button>
                            )}
                          </div>
                        </div>
                      </AccordionSummary>
                      <AccordionDetails>
                        <div
                          css={{
                            background: '#151927',
                            borderRadius: ' 0% 0% 10px 10px',
                            height: '100px',
                            marginTop: '-32px',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            flexDirection: 'row',
                            padding: '10px',
                            fontSize: '13px',
                          }}
                        >
                          <div
                            css={{
                              display: 'flex',
                              alignItems: 'center',
                              flexDirection: 'column',
                            }}
                          >
                            <span css={{ fontWeight: 'bold' }}>Rating:</span>
                            <Rating
                              name="courier-rating"
                              value={3.5}
                              readOnly
                              size="small"
                              precision={0.5}
                              sx={{
                                marginLeft: '5px',
                              }}
                            />
                          </div>
                          <div>
                            <span>Jours de travail:</span>
                            {courier.workingDays.length > 0 ? (
                              <p css={{ color: '#878A99' }}>
                                {courier.workingDays.join(', ')}
                              </p>
                            ) : (
                              <p css={{ color: '#878A99' }}>
                                Aucun jour de travail sélectionné.
                              </p>
                            )}
                          </div>

                          <div>
                            <span>Total missions :</span>

                            <p css={{ color: '#878A99' }}>1200</p>
                          </div>
                          <div>
                            <Button
                              variant="contained"
                              css={{
                                width: '105px',
                                background: '#D9D9D966',
                                border: '1px solid #D9DCE7',
                                height: '25px',
                                borderRadius: '10px',
                                color: '#151927',
                                fontSize: '11px',
                              }}
                              onClick={(event) => {
                                event.stopPropagation();
                                navigate(
                                  `/company/couriers/details/${courier.id}`,
                                );
                              }}
                            >
                              Voir plus
                            </Button>
                          </div>
                        </div>
                      </AccordionDetails>
                    </Accordion>
                    <Modal
                      open={openModal}
                      onClose={handleCloseModal}
                      css={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <div
                        css={{
                          backgroundColor: '#fff',
                          borderRadius: '10px',
                          width: '600px',
                          height: '220px',
                          display: 'flex',
                          flexDirection: 'column',
                        }}
                      >
                        {' '}
                        <div
                          css={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            marginRight: '0px',
                          }}
                        >
                          <IconButton
                            aria-label="close"
                            onClick={handleCloseModal}
                            size="small"
                          >
                            <CloseIcon css={{ color: '#FB6D10' }} />
                          </IconButton>
                        </div>
                        <div
                          css={{
                            display: 'flex',
                            flexDirection: 'column',
                            padding: '20px',
                            justifyContent: 'center',
                            alignItems: 'center',
                          }}
                        >
                          <div>
                            <ElectricRickshawIcon
                              sx={{ color: '#FB6D10', fontSize: '35px' }}
                            />
                          </div>
                          <div
                            css={{
                              color: 'black',
                              fontSize: '18px',
                              fontWeight: 'bold',
                            }}
                          >
                            Voulez-Vous Réellement Affecter ce courrier ?
                          </div>
                          <div css={{ display: 'flex', gap: '10px' }}>
                            <Button
                              variant="contained"
                              css={{
                                width: '150px',
                                background: '#FB6D101A',
                                border: '1px solid #1519271A',
                                height: '38px',
                                borderRadius: '10px',
                                color: '#151927',
                                fontSize: '11px',
                                marginTop: '20px',
                              }}
                              onClick={() => {
                                handleOpenStepper(courier.id);
                                handleCloseModal();
                              }}
                            >
                              Affecter pour une mission
                            </Button>
                            <Button
                              variant="contained"
                              css={{
                                width: '105px',
                                background: '#FB6D10',
                                border: '1px solid #FE955042',
                                height: '38px',
                                borderRadius: '10px',
                                color: '#151927',
                                fontSize: '11px',
                                marginTop: '20px',
                              }}
                              onClick={() => {
                                callCreateEmployemnt({
                                  variables: {
                                    courierId: idCourier as any,
                                    companyId: companyData?.companyByUserId
                                      .id as any,
                                    endDate: '2023-10-30T08:00:00Z',
                                    startDate: '2023-10-15T08:00:00Z',
                                  },
                                });
                              }}
                            >
                              Affecter
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Modal>
                    <Modal
                      open={openStepper}
                      onClose={handleCloseStepper}
                      css={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <div
                        css={{
                          backgroundColor: '#fff',
                          borderRadius: '10px',
                          width: '550px',
                          height: '470px',
                          display: 'flex',
                          flexDirection: 'column',
                        }}
                      >
                        {' '}
                        <div
                          css={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            marginRight: '0px',
                          }}
                        >
                          <IconButton
                            aria-label="close"
                            onClick={handleCloseStepper}
                            size="small"
                          >
                            <CloseIcon css={{ color: '#FB6D10' }} />
                          </IconButton>
                        </div>
                        <form
                          css={{
                            display: 'flex',
                            flexDirection: 'column',
                            padding: '20px',
                            justifyContent: 'center',
                            alignItems: 'center',
                          }}
                          onSubmit={handleSubmit(
                            (data) => handleCreateMission(data, courier.id),
                            () =>
                              opensnack({
                                message: 'Donnés invalides',
                                severity: 'error',
                              }),
                          )}
                        >
                          <div>
                            <ElectricRickshawIcon
                              sx={{
                                color: '#FB6D10',
                                fontSize: '35px',
                              }}
                            />
                          </div>
                          <div
                            css={{
                              color: 'black',
                              fontSize: '18px',
                              fontWeight: 'bold',
                            }}
                          >
                            Affectation pour un emploi{' '}
                          </div>
                          <div
                            css={{
                              display: 'flex',
                              gap: '10px',
                              width: '80%',

                              alignItems: 'center',
                            }}
                          >
                            <span
                              css={{ marginTop: '8px', fontWeight: 'bold' }}
                            >
                              Date de mission:
                            </span>
                            <TextField
                              {...register('date')}
                              name="date"
                              size="small"
                              margin="normal"
                              css={{
                                width: '180px',
                              }}
                              type="date"
                            />
                          </div>
                          <div
                            css={{
                              display: 'flex',
                              gap: '10px',
                              width: '80%',

                              alignItems: 'center',
                            }}
                          >
                            <TextField
                              {...register('description')}
                              name="description"
                              label="Description"
                              size="small"
                              margin="normal"
                              css={{
                                width: '350px',
                              }}
                              type="text"
                            />
                          </div>
                          <div
                            css={{
                              display: 'flex',
                              gap: '10px',
                              width: '80%',

                              alignItems: 'center',
                            }}
                          >
                            <TextField
                              {...register('address')}
                              name="address"
                              label="Adresse"
                              size="small"
                              margin="normal"
                              css={{
                                width: '350px',
                              }}
                              type="text"
                            />
                          </div>
                          <div
                            css={{
                              display: 'flex',
                              gap: '10px',
                              width: '80%',

                              alignItems: 'center',
                            }}
                          >
                            <TextField
                              {...register('quantity')}
                              name="quantity"
                              label="Quantité"
                              size="small"
                              margin="normal"
                              css={{
                                width: '350px',
                              }}
                              type="text"
                            />
                          </div>
                          <div css={{ display: 'flex', gap: '10px' }}>
                            <Button
                              variant="contained"
                              css={{
                                width: '105px',
                                background: '#FB6D101A',
                                border: '1px solid #1519271A',
                                height: '38px',
                                borderRadius: '10px',
                                color: '#151927',
                                fontSize: '11px',
                                marginTop: '20px',
                              }}
                              onClick={() => {
                                handleCloseModal();
                              }}
                            >
                              Annuler
                            </Button>
                            <Button
                              variant="contained"
                              css={{
                                width: '105px',
                                background: '#FB6D10',
                                border: '1px solid #FE955042',
                                height: '38px',
                                borderRadius: '10px',
                                color: '#151927',
                                fontSize: '11px',
                                marginTop: '20px',
                              }}
                              type="submit"
                            >
                              Affecter
                            </Button>
                          </div>
                        </form>
                      </div>
                    </Modal>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchCouriers;
