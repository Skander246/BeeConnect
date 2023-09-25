import React, { useEffect, useState, useRef, useContext } from 'react';
import { useForm } from 'react-hook-form';

import * as am4core from '@amcharts/amcharts4/core';
import * as am4maps from '@amcharts/amcharts4/maps';
import am4themes_animated from '@amcharts/amcharts4/themes/animated';
import Select from '@components/inputs/Select';
import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import useUser from '@hooks/useUser';
import { lazyQuery, mutation, query } from '@libs/graphql';
import { UPDATE_COURIER_MUTATION } from '@libs/requests/lib/courier/documents';
import { COURIER_BY_USER_ID_QUERY } from '@libs/requests/lib/courier/documents';
import { GOVERNORATES_QUERY } from '@libs/requests/lib/governorate/documents';
import CloseIcon from '@mui/icons-material/Close';
import EmailIcon from '@mui/icons-material/Email';
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
import { Button, InputAdornment, Modal, TextField } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import MenuItem from '@mui/material/MenuItem';
interface CourierInformationProps {
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;

  workingDays?: string[];
  disponibility?: boolean;
}

interface MapProps {
  selectedStates: string[];
  setSelectedStates: React.Dispatch<React.SetStateAction<string[]>>;
}
const daysOfWeek = [
  { title: 'Monday', value: 'Monday' },
  { title: 'Tuesday', value: 'Tuesday' },
  { title: 'Wednesday', value: 'Wednesday' },
  { title: 'Thursday', value: 'Thursday' },
  { title: 'Friday', value: 'Friday' },
  { title: 'Saturday', value: 'Saturday' },
  { title: 'Sunday', value: 'Sunday' },
];

const useCourier = mutation(UPDATE_COURIER_MUTATION);
const useGovernorates = query(GOVERNORATES_QUERY, ['name', 'id']);
const useGetCourier = lazyQuery(COURIER_BY_USER_ID_QUERY);

const Map = ({ selectedStates, setSelectedStates }: MapProps) => {
  const user = useUser();

  const mapRef = useRef(null);
  const [callGetCourier, { data: courierData }] = useGetCourier();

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

  useEffect(() => {
    setSelectedStates(
      courierData?.courierByUserId.governorates.map(
        (governorate: any) => governorate.name,
      ) || [],
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courierData]);

  useEffect(() => {
    // Load the necessary modules for amCharts
    am4core.useTheme(am4themes_animated);

    // Create a chart instance
    const chart = am4core.create(mapRef.current as any, am4maps.MapChart);

    // Set the map projection
    chart.projection = new am4maps.projections.Miller();

    // Load the Tunisia map data
    chart.geodataSource.url =
      'https://www.amcharts.com/lib/4/geodata/json/tunisiaLow.json';
    chart.geodataSource.load();

    const polygonSeries = chart.series.push(new am4maps.MapPolygonSeries());
    polygonSeries.useGeodata = true;
    polygonSeries.mapPolygons.template.fill = am4core.color('#67b7dc');
    const polygonTemplate = polygonSeries.mapPolygons.template;

    polygonTemplate.tooltipText = '{name}';
    polygonTemplate.nonScalingStroke = true;
    polygonTemplate.strokeWidth = 0.5;

    polygonTemplate.events.on('hit', (event) => {
      const clickedState = (
        event.target.dataItem.dataContext as { name: string }
      ).name;
      const isSelected = selectedStates.includes(clickedState);

      if (isSelected) {
        setSelectedStates(
          selectedStates.filter((state) => state !== clickedState),
        );
      } else {
        setSelectedStates([...selectedStates, clickedState]);
      }
    });
    chart.logo.disabled = true; // Add this line to disable the link

    polygonTemplate.adapter.add('fill', (fill, target) => {
      const dataContext = target.dataItem.dataContext;
      // eslint-disable-next-line no-prototype-builtins
      if (dataContext && dataContext.hasOwnProperty('name')) {
        const stateName = (dataContext as { name: string }).name;
        if (selectedStates.includes(stateName)) {
          return chart.colors.getIndex(1).brighten(-0.5);
        }
      }
      return fill;
    });

    const hs = polygonTemplate.states.create('hover');
    hs.properties.fill = am4core.color('#677935');

    return () => {
      chart.dispose();
    };
  }, [selectedStates, setSelectedStates]);

  return (
    <div
      id="map"
      ref={mapRef}
      style={{
        width: '100%',
        height: '470px',
        border: '1px solid black',
      }}
    ></div>
  );
};

const CourierInformation = (props: CourierInformationProps) => {
  const [open, setOpen] = useState(false);
  const [additionalModalOpen, setAdditionalModalOpen] = useState(false);
  const [callGetCourier, { data: courierData }] = useGetCourier();
  const user = useUser();

  const allDaysSelected =
    courierData?.courierByUserId.workingDays.length === daysOfWeek.length;
  console.log(daysOfWeek.length, 'lengtth1');
  console.log(courierData?.courierByUserId.workingDays.length, 'lengtth2');

  const opensnack = useContext(SnackBarContext);
  const { data: governorates } = useGovernorates();

  const [selectedStates, setSelectedStates] = useState<string[]>([]);
  const handleOpen = () => {
    setOpen(true);
  };
  console.log(governorates);

  const handleClose = () => {
    setOpen(false);
  };
  const [callUpdateCourier] = useCourier({
    onCompleted: () => {
      opensnack({
        severity: 'success',
        message: `Courier a été modifier`,
      });

      handleAdditionalModalClose();
      handleClose();
    },
    onError: (error) => {
      opensnack({
        severity: 'error',
        message: 'Erreur lors de la modification du courier',
      });
      console.error('Error updating courier', error);
    },
  });

  const selectedGovernorateNames = selectedStates.map((state) => {
    const governorate = governorates?.governorates.data.find(
      (governorate: any) => governorate.name === state,
    );
    return governorate?.id || '';
  });

  const {
    handleSubmit,
    register,
    control,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: props.firstName || '',
      lastName: props.lastName || '',
      email: props.email || '',
      phoneNumber: props.phoneNumber || '',
      workingDays: props.workingDays || [],
    },
  });
  useEffect(() => {
    if (courierData?.courierByUserId) {
      setValue('firstName', courierData.courierByUserId.firstName || '');
      setValue('lastName', courierData.courierByUserId.lastName || '');
      setValue('email', user?.email || '');
      setValue('phoneNumber', courierData.courierByUserId.phoneNumber || '');
      setValue('workingDays', courierData.courierByUserId.workingDays || []);
    }
  }, [courierData, setValue, user]);

  console.log('Selected id', courierData?.courierByUserId.id as string);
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
  console.log(courierData);

  const handleAdditionalModalOpen = () => {
    setAdditionalModalOpen(true);
  };

  const handleAdditionalModalClose = () => {
    setAdditionalModalOpen(false);
  };
  const handleUpdateCourier = (data: any) => {
    callUpdateCourier({
      variables: {
        id: courierData?.courierByUserId.id as string,
        phoneNumber: data.phoneNumber,
        firstName: data.firstName,
        lastName: data.lastName,
        workingDays: data.workingDays,
        user: { email: data.email },
        governorates: selectedGovernorateNames,
      },
    });
  };
  return (
    <div css={{ padding: '37px' }}>
      <div
        css={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div css={{ display: 'flex', flexDirection: 'column' }}>
          <span css={{ fontWeight: 'bold' }}>Informations personnelles</span>
          <span css={{ color: '#707070', fontSize: '13px' }}>
            Modifiez des informations de base, comme votre nom ou votre adresse
            e-mail.
          </span>
        </div>
        <Button
          variant="outlined"
          sx={{
            marginLeft: '40px',
            width: '120px',
            color: 'black',
            textTransform: 'none',
            border: '1px solid #151927',
            background: 'transparent',
          }}
          type="submit"
          onClick={handleAdditionalModalOpen}
        >
          Modifier
        </Button>{' '}
      </div>
      <div
        css={{
          display: 'flex',
          flexDirection: 'row',
          gap: '10rem',
          alignItems: 'center',
          marginTop: '50px',
        }}
      >
        <div
          css={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: '15px',
            justifyContent: 'center',
          }}
        >
          <p>Nom</p>
          <p>Prénom</p>
          <p>Email</p>
          <p>Numéro de téléphone</p>
          <p>Jours de travail</p>
        </div>
        <div
          css={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <p css={{ fontWeight: 'bold' }}>{props.firstName}</p>
          <p css={{ fontWeight: 'bold' }}>{props.lastName}</p>
          <p css={{ fontSize: '15px' }}>{props.email}</p>
          <p css={{ fontSize: '15px' }}>+216 {props.phoneNumber}</p>
          <p css={{ fontSize: '15px' }}>
            {allDaysSelected ? 'Tous les jours' : props.workingDays?.join(' ')}
            {props.workingDays?.length === 0
              ? "Vous n 'avez pas encore de jours de travail choisi"
              : ''}
          </p>{' '}
        </div>
      </div>
      <div
        css={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '50px',
        }}
      >
        <div css={{ display: 'flex', flexDirection: 'column' }}>
          <span css={{ fontWeight: 'bold' }}>Autres informations</span>
          <span css={{ color: '#707070', fontSize: '13px' }}>
            Informations spécifiques à votre statut de transporteur.
          </span>
        </div>
        <Button
          variant="outlined"
          sx={{
            marginLeft: '40px',
            width: '120px',
            color: 'black',
            textTransform: 'none',
            border: '1px solid #151927',
            background: 'transparent',
          }}
          type="submit"
          onClick={handleOpen}
        >
          Modifier
        </Button>
      </div>{' '}
      <div
        css={{
          display: 'flex',
          flexDirection: 'row',
          gap: '10rem',
          alignItems: 'center',
          marginTop: '50px',
        }}
      >
        <div
          css={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: '15px',
            justifyContent: 'center',
          }}
        >
          <p>Zone</p>
          <p>Disponibilité</p>
        </div>
        <div
          css={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          {courierData?.courierByUserId?.governorates &&
          courierData.courierByUserId.governorates.length > 0 ? (
            <p css={{ fontWeight: 'bold' }}>
              {courierData?.courierByUserId.governorates.map((e) => (
                <span key={e.id}>{e.name}&nbsp;</span>
              ))}
            </p>
          ) : (
            <p>Vous n'avez pas encore de zones de gouvernorats.</p>
          )}
          <p css={{ fontSize: '15px' }}>
            {props.disponibility ? 'Disponible' : 'Non disponible'}
          </p>
        </div>
      </div>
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
            backgroundColor: '#fff',
            borderRadius: '10px',
            width: '800px',
            height: '600px',
            padding: '20px',
            display: 'flex',
            gap: '20px',
          }}
        >
          <div css={{ width: '55%' }}>
            <h2 css={{ marginBottom: '20px' }}>Sélectionnez un Gouvernorat</h2>
            <Map
              selectedStates={selectedStates}
              setSelectedStates={setSelectedStates}
            />
          </div>
          <div
            css={{
              width: '45%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <h2>États Sélectionnés</h2>
            {selectedStates.length === 0 ? (
              <p css={{ color: '#707070', fontSize: '13px' }}>
                Aucun gouvernorat sélectionné pour le moment.
              </p>
            ) : (
              <>
                <p css={{ color: '#707070', fontSize: '13px' }}>
                  Les gouvernorats que vous avez sélectionnés :
                </p>
                <div css={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                  {selectedStates.map((state) => (
                    <span
                      css={{
                        background: '#5B56DC1A',
                        border: '1px solid #BED2D6',
                        width: '105px',
                        borderRadius: '14px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginTop: '10px',
                        padding: '5px',
                      }}
                      key={state}
                    >
                      {state}
                    </span>
                  ))}
                </div>
              </>
            )}{' '}
            <div
              css={{
                marginTop: 'auto',
                justifyContent: 'end',
                alignSelf: 'flex-end',
                padding: '20px',
              }}
            >
              <Button
                variant="outlined"
                sx={{
                  width: '120px',
                  color: 'white',

                  textTransform: 'none',
                  border: '1px solid #151927',
                  background: '#151927',
                  '&:hover': { backgroundColor: '#151927' },
                }}
                type="submit"
                onClick={handleUpdateCourier}
              >
                Modifier
              </Button>
            </div>
          </div>
        </div>
      </Modal>
      <Modal
        open={additionalModalOpen}
        onClose={handleAdditionalModalClose}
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
            width: '800px',
            height: '600px',
            paddingTop: '20px',
            paddingLeft: '40px',
            paddingRight: '50px',
            paddingBottom: '20px',
            overflow: 'auto',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            css={{
              display: 'flex',
              justifyContent: 'flex-end',
              marginRight: '-20px',
            }}
          >
            <IconButton
              aria-label="close"
              onClick={handleAdditionalModalClose}
              size="small"
            >
              <CloseIcon />
            </IconButton>
          </div>
          <div css={{ marginTop: '-30px' }}>
            <div>
              <h2>Authentification</h2>
            </div>
            <div>
              <span css={{ color: '#707070', fontSize: '13px' }}>
                Modifiez des informations de base, comme votre nom ou votre
                adresse e-mail.
              </span>{' '}
            </div>
            <div
              css={{
                display: 'flex',
                flexDirection: 'column',
                marginTop: '10px',
              }}
            >
              <TextField
                disabled
                label="Courier"
                sx={{ background: '#B7E2FF69', color: 'black !important' }}
                size="small"
                margin="normal"
              />
              <TextField
                {...register('firstName')}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon />
                    </InputAdornment>
                  ),
                }}
                label="Nom"
                placeholder={courierData?.courierByUserId.firstName}
                size="small"
                margin="normal"
              />
              <TextField
                {...register('lastName')}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PermIdentityIcon />
                    </InputAdornment>
                  ),
                }}
                placeholder={courierData?.courierByUserId.lastName}
                label="Prenom"
                size="small"
                margin="normal"
              />
              <TextField
                {...register('email')}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon />
                    </InputAdornment>
                  ),
                }}
                placeholder={user?.email}
                label="email"
                size="small"
                margin="normal"
              />
              <TextField
                {...register('phoneNumber')}
                label="numéro de télephone"
                placeholder={courierData?.courierByUserId.phoneNumber}
                size="small"
                margin="normal"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneIcon />
                    </InputAdornment>
                  ),
                }}
              />
              <div
                css={{
                  width: '100%',
                  marginTop: '10px',
                  padding: '10px',
                  height: '110px',
                  display: 'flex',
                  border: '1px dashed grey',
                  borderRadius: '10px',
                  alignItems: 'center',
                }}
              >
                <p>Jours de travail:</p>{' '}
                <Select
                  size="small"
                  multiple
                  name="workingDays"
                  control={control}
                  options={
                    daysOfWeek.map((s) => ({
                      title: s.title,
                      value: s.value,
                    })) || []
                  }
                  css={{ width: '81%', marginLeft: '10px' }}
                />
              </div>
            </div>
            <div
              css={{
                display: 'flex',
                justifyContent: 'flex-end',
                width: '100%',
              }}
            >
              <Button
                variant="outlined"
                sx={{
                  marginLeft: '40px',
                  width: '180px',
                  textTransform: 'none',
                  border: '1px solid #151927',
                  background: '#151927',
                  marginTop: '20px',
                }}
                type="submit"
                onClick={handleSubmit(handleUpdateCourier)}
              >
                Modifier
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default CourierInformation;
