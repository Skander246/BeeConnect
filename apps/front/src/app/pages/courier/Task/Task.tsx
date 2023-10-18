import axios from 'axios';
import type { FeatureCollection } from 'geojson';
import mapboxgl from 'mapbox-gl';
import { useContext, useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import ReactMapGL, { Layer, Source, MapRef, Popup } from 'react-map-gl';
import type { SymbolLayer } from 'react-map-gl';
import zod from 'zod';

import TableAction from '@components/data-display/TableAction';
import Select from '@components/inputs/Select';
import Submit from '@components/inputs/Submit';
import TextField from '@components/inputs/TextField';
import makeCrud, { CrudFormProps } from '@components/ui/Crud/Crud';
import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import useSnackBar from '@hooks/useSnackBar';
import { query, mutation } from '@libs/graphql';
import {
  CHANGE_TASK_STATUS_MUTATION,
  TASKS_QUERY,
  TASK_QUERY,
  COMPLETE_TASK_MUTATION,
} from '@libs/requests/task/documents';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PlayCircleFilledWhiteIcon from '@mui/icons-material/PlayCircleFilledWhite';
import { Button, Modal } from '@mui/material';

const useTasks = query(TASKS_QUERY, ['address', 'id']);
const useUpdateTask = mutation(CHANGE_TASK_STATUS_MUTATION);
const useAcceptTask = mutation(COMPLETE_TASK_MUTATION);

type MapboxMapProps = {
  lat: number;
  lng: number;
};
const updatePaths = [
  'id',
  'address',
  'description',
  'latitude',
  'longitude',
  'taskDate',
  'status',
  'quantity',
  'employment.company.commercialName',
] satisfies (typeof TASKS_QUERY)['_paths'][];
const MAPBOX_TOKEN =
  'pk.eyJ1Ijoic2thbmRlcjI2IiwiYSI6ImNsbHh6Z3RmdzA3MGczcW4xeThibndkdjQifQ.9g3CRKMfTUvHiwbZodEz-Q';
const MapboxMap = ({ lat, lng }: MapboxMapProps) => {
  const [newPlace, setNewPlace] = useState({
    latitude: lat,
    longitude: lng,
    placeName: '',
  });
  const [imageLoaded, setImageLoaded] = useState(false);
  const _mapRef = useRef<MapRef>(null);

  const geojson: FeatureCollection = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [newPlace.longitude, newPlace.latitude],
        },
        properties: {},
      },
    ],
  };

  const layerStyle: SymbolLayer = {
    id: 'point',
    type: 'symbol',
    layout: {
      'icon-image': 'map-pin',
      'icon-size': 0.5,
    },
    paint: {
      'icon-color': 'red',
    },
  };
  const [popup, setPopup] = useState<{
    latitude: number;
    longitude: number;
    placeName: string;
  } | null>(null);

  const handleMapClick = async (event: any) => {
    try {
      if (event.lngLat) {
        const { lng, lat } = event.lngLat;
        console.log(lat);

        const response = await axios.get(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${MAPBOX_TOKEN}`,
        );

        const placeName = response.data.features[0].place_name;
        console.log('Place Name:', placeName);

        setPopup({ latitude: lat, longitude: lng, placeName });
      }
    } catch (error) {
      console.error('Error fetching place name:', error);
    }
  };

  const initialViewState = {
    latitude: newPlace.latitude !== 0 ? newPlace.latitude : 33.8921,
    longitude: newPlace.longitude !== 0 ? newPlace.longitude : 9.5615,
    zoom: 6,
    bearing: 0,
    pitch: 0,
  };
  const [animatedViewport, setAnimatedViewport] = useState(initialViewState);

  const animateToZoom = (targetZoom: number) => {
    const animationStep = 0.05;
    let currentZoom = animatedViewport.zoom;

    const animationInterval = setInterval(() => {
      if (currentZoom < targetZoom) {
        currentZoom += animationStep;
        setAnimatedViewport((prevViewport) => ({
          ...prevViewport,
          zoom: currentZoom,
        }));
      } else {
        clearInterval(animationInterval);
      }
    }, 25);
  };

  useEffect(() => {
    // Add a delay before animating the zoom to allow the map to initialize
    const animationTimeout = setTimeout(() => {
      animateToZoom(6);
    }, 1000);

    return () => {
      clearTimeout(animationTimeout);
    };
  }, []);

  return (
    <div
      css={{
        width: '1100px',
        height: '800px',
        position: 'relative',
        borderRadius: '20px',
      }}
    >
      <ReactMapGL
        ref={(_mapRef) => {
          if (!imageLoaded) {
            const map = _mapRef?.getMap();
            console.log('image', map);

            if (map && !map.hasImage('map-pin')) {
              map.loadImage(
                'https://img.icons8.com/color/48/000000/marker.png',
                (error, image) => {
                  if (error) throw error;
                  console.log('image: ', image);
                  if (image) {
                    setImageLoaded(true);
                    map.addImage('map-pin', image);
                  }
                },
              );
            }
          }
        }}
        style={{ width: '1100px', height: '800px', borderRadius: '20px' }}
        mapboxAccessToken={MAPBOX_TOKEN}
        mapStyle="mapbox://styles/skander26/cllyiqqzz00lx01qyfttl82wl"
        attributionControl={false}
        initialViewState={animatedViewport}
        onClick={handleMapClick}
        minZoom={6}
      >
        <Source id="my-data" type="geojson" data={geojson}>
          <Layer {...layerStyle} />
        </Source>{' '}
        {popup && (
          <Popup
            latitude={popup.latitude}
            longitude={popup.longitude}
            closeButton={true}
            anchor="bottom"
            style={{ width: '100px', height: '100px', background: 'red' }}
            closeOnClick={false}
            onClose={() => setPopup(null)}
          >
            <div css={{ width: '100px', height: '100px', background: 'red' }}>
              {popup.placeName}
            </div>
          </Popup>
        )}
      </ReactMapGL>
    </div>
  );
};

const Crud = makeCrud({
  List: TASKS_QUERY,
  headers: [
    { title: 'ID', key: 'id', dataIndex: 'id' },
    { title: 'Adresse', key: 'address', dataIndex: 'address' },
    { title: 'Description', key: 'description', dataIndex: 'description' },
    { title: 'Quantité', key: 'quantity', dataIndex: 'quantity' },

    {
      title: 'Status',
      render: (item) => (
        <div>
          {item.status === 'PENDING' && (
            <span
              css={{
                display: 'flex',
                justifyContent: 'center',
                borderRadius: '20px',
                paddingLeft: '20',
                paddingRight: '20',
                background: '#ECCC7166',
                borderColor: '#15192724',
              }}
            >
              {item.status}
            </span>
          )}
          {item.status === 'ONGOING' && (
            <span
              css={{
                display: 'flex',
                justifyContent: 'center',
                borderRadius: '20px',
                paddingLeft: '20',
                paddingRight: '20',
                background: '#FB6D10',
                borderColor: '#15192724',
              }}
            >
              {item.status}
            </span>
          )}
          {item.status === 'COMPLETED' && (
            <span
              css={{
                display: 'flex',
                justifyContent: 'center',
                borderRadius: '20px',
                paddingLeft: '20',
                paddingRight: '20',
                background: '#76DD7D66',
                borderColor: '#15192724',
              }}
            >
              {item.status}
            </span>
          )}
        </div>
      ),
    },
    {
      title: 'Date de livraison',
      render: (item) => {
        const date = new Date(item.taskDate);
        const formattedStartDate = date.toLocaleDateString('en-GB');

        return formattedStartDate;
      },
    },
    {
      title: 'Company',
      render: (item) => item.employment.company.commercialName,
    },
  ],
  Get: TASK_QUERY,
  paths: [
    'id',
    'address',
    'description',
    'taskDate',
    'status',
    'quantity',
    'employment.company.commercialName',
    'latitude',
    'longitude',
  ],
  updatePaths,
});

export default function TaskPage() {
  const opensnack = useContext(SnackBarContext);
  const [isMapOpen, setisMapOpen] = useState(false);
  const [isStartOpen, setisStartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null); // Initialize it with null or an initial value

  const [coordinates, setCoordinates] = useState({ lat: 0, lng: 0 });
  const [callUpdateTask] = useUpdateTask({
    onCompleted: () => {
      opensnack({
        severity: 'success',
        message: `Vous avez commencer cette livraison`,
      });
    },
    onError: (error) => {
      opensnack({
        severity: 'error',
        message: 'Erreur lors de la modification du livraison',
      });
      console.error('Error updating courier', error);
    },
  });
  const [callAcceptTask] = useAcceptTask({
    onCompleted: () => {
      opensnack({
        severity: 'success',
        message: `Vous avez terminée cette livraison`,
      });
    },
    onError: (error) => {
      opensnack({
        severity: 'error',
        message: 'Erreur lors de la modification du livraison',
      });
      console.error('Error updating courier', error);
    },
  });
  const handleUpdateTask = (data: any) => {
    callUpdateTask({
      variables: {
        id: data.id,
      },
    });
    closeStartModel();
  };
  const handleCompleteTask = (data: any) => {
    callAcceptTask({
      variables: {
        id: data.id,
      },
    });
  };
  const openMap = (lat: number, lng: number) => {
    setCoordinates({ lat: lat, lng: lng });
    setisMapOpen(true);
  };
  const closeMap = () => {
    setisMapOpen(false);
  };
  const openStartModal = (data: any) => {
    setSelectedItem(data);

    setisStartOpen(true);
  };
  const closeStartModel = () => {
    setisStartOpen(false);
  };
  return (
    <>
      <div
        css={{
          marginTop: '30px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {' '}
        <AssignmentIcon css={{ color: '#FB6D10' }} fontSize="small" />
        <span
          css={{
            marginLeft: '5px',
            color: '#878A99',
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          {' '}
          &gt; &nbsp; Mes Tâches
        </span>
      </div>
      <div
        css={{
          display: 'flex',
          marginTop: '10px',
          flexDirection: 'column',
          marginBottom: '20px',
        }}
      >
        <span css={{ fontWeight: 'bold', fontSize: '16px' }}>Mes tâches </span>
        <span
          css={{
            marginTop: '5px',

            color: '#878A99',
            fontSize: '12px',
          }}
        >
          Découvrez vos tâches en ici.
        </span>
      </div>
      <Crud
        formVariant="page"
        renderTableActions={(item) => (
          <div>
            {item.status === 'PENDING' && (
              <TableAction
                title="Commencer la livraison"
                icon={<PlayCircleFilledWhiteIcon color="primary" />}
                onClick={() => openStartModal(item)}
              />
            )}
            {item.status === 'ONGOING' && (
              <TableAction
                variant="view"
                onClick={() => openMap(item.latitude, item.longitude)}
              />
            )}
            {item.status === 'ONGOING' && (
              <TableAction
                variant="closed"
                onClick={() => handleCompleteTask(item)}
              />
            )}
            {item.status === 'COMPLETED' && <TableAction variant="validate" />}
          </div>
        )}
      />

      <Modal
        open={isMapOpen}
        onClose={closeMap}
        css={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: '20px',
        }}
      >
        <div
          css={{
            display: 'flex',
            justifyContent: 'center',
            flexDirection: 'column',
            alignItems: 'center',
            borderRadius: '20px',
          }}
        >
          <MapboxMap lat={coordinates.lat} lng={coordinates.lng} />
        </div>
      </Modal>
      <Modal
        open={isStartOpen}
        onClose={closeStartModel}
        css={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: '20px',
        }}
      >
        <div
          css={{
            display: 'flex',
            justifyContent: 'center',
            flexDirection: 'column',
            alignItems: 'center',
            background: 'white',
            borderRadius: '20px',
            width: '500px',
            height: '200px',
          }}
        >
          {' '}
          <div>
            {/* <ElectricRickshawIcon sx={{ color: '#FB6D10', fontSize: '35px' }} /> */}
          </div>
          <div
            css={{
              color: 'black',
              fontSize: '18px',
              fontWeight: 'bold',
            }}
          >
            Voulez-Vous commencer la livraison maintenant ?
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
            >
              Non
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
              onClick={() => handleUpdateTask(selectedItem)}
            >
              Oui,je confirme
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
