import React, { useEffect, useState, useRef, useContext } from 'react';

import * as am4core from '@amcharts/amcharts4/core';
import * as am4maps from '@amcharts/amcharts4/maps';
import am4themes_animated from '@amcharts/amcharts4/themes/animated';
import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import { mutation } from '@libs/graphql';
import { UPDATE_COURIER_MUTATION } from '@libs/requests/lib/courier/documents';
import { Button, Modal } from '@mui/material';

interface CourierInformationProps {
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  disponibility?: boolean;
}

interface MapProps {
  selectedStates: string[];
  setSelectedStates: React.Dispatch<React.SetStateAction<string[]>>;
}

const useCourier = mutation(UPDATE_COURIER_MUTATION);

const Map = ({ selectedStates, setSelectedStates }: MapProps) => {
  const mapRef = useRef(null);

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
  const opensnack = useContext(SnackBarContext);

  const [selectedStates, setSelectedStates] = useState<string[]>([]);
  const [callUpdateCourier] = useCourier({
    onCompleted: () => {
      opensnack({
        severity: 'success',
        message: `Courier a été modifier`,
      });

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
  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  const handleUpdateCourier = () => {
    callUpdateCourier({
      variables: {
        id: '1',
        phoneNumber: '12345678',
        firstName: 'John',
        lastName: 'skan',
        governorates: ['1', '2'],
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
          <p css={{ fontWeight: 'bold' }}>h</p>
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
          <div css={{ width: '45%' }}>
            <h2>États Sélectionnés</h2>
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
              onClick={handleUpdateCourier}
            >
              Modifier
            </Button>
            {selectedStates.length === 0 ? (
              <p css={{ color: '#707070', fontSize: '13px' }}>
                Aucun gouvernorat sélectionné pour le moment.
              </p>
            ) : (
              <>
                <p css={{ color: '#707070', fontSize: '13px' }}>
                  Les gouvernorats que vous avez sélectionnés :
                </p>
                <div
                  css={{ display: 'flex', padding: '5px', flexWrap: 'wrap' }}
                >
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
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default CourierInformation;
