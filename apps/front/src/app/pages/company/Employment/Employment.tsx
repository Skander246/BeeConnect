import axios from 'axios';
import { parseISO, formatISO } from 'date-fns'; // Import parseISO from date-fns
import type { FeatureCollection } from 'geojson';
import { useContext, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import ReactMapGL, { Layer, Source, MapRef } from 'react-map-gl';
import type { SymbolLayer } from 'react-map-gl';
import { useNavigate } from 'react-router-dom';

import makeCrud from '@components/ui/Crud/Crud';
import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import { useSnackBar } from '@hooks/useSnackBar';
import { mutation } from '@libs/graphql';
import {
  EMPLOYMENTS_QUERY,
  EMPLOYMENT_QUERY,
  UPDATE_EMPLOYMENT_MUTATION,
} from '@libs/requests/employement/documents';
import { CREATE_TASK_MUTATION } from '@libs/requests/task/documents';
import CloseIcon from '@mui/icons-material/Close';
import LocationOnIcon from '@mui/icons-material/LocationOn'; // Add this import
import MapsHomeWorkIcon from '@mui/icons-material/MapsHomeWork';
import PersonIcon from '@mui/icons-material/Person'; // Add this import
import UnpublishedIcon from '@mui/icons-material/Unpublished';
import VerifiedIcon from '@mui/icons-material/Verified';
import WorkIcon from '@mui/icons-material/Work'; // Add this import
import { Button, InputAdornment } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';

const updatePaths = [
  'id',

  'startDate',
  'endDate',
] satisfies (typeof EMPLOYMENT_QUERY)['_paths'][];

interface Employment {
  id: string;
  startDate: number;
  endDate: number;
  approved: boolean;
  courier: {
    id: string;
    firstName: string;
    lastName: string;
  };
  company: {
    name: string;
    id: string;
  };
}
let place = '';
let finalLat = 0;
let finalLng = 0;
const MAPBOX_TOKEN =
  'pk.eyJ1Ijoic2thbmRlcjI2IiwiYSI6ImNsbHh6Z3RmdzA3MGczcW4xeThibndkdjQifQ.9g3CRKMfTUvHiwbZodEz-Q';

const useTask = mutation(CREATE_TASK_MUTATION);
const MapboxMap = () => {
  const [newPlace, setNewPlace] = useState({
    latitude: 0,
    longitude: 0,
    placeName: '',
  });
  const { openSnackbar } = useSnackBar();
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

  const handleMapClick = async (event: any) => {
    console.log('Clicked event:', event);
    const { lat, lng } = event.lngLat;
    console.log('Clicked coordinates:', lng, lat);
    console.log('Clicked coordinates new place:', newPlace);
    console.log();
    if (lat < 30.0 || lat > 37.5 || lng < 7.5 || lng > 11.8) {
      openSnackbar({
        message: 'Vous ne pouvez sélectionner que des lieux en Tunisie.',
        severity: 'error',
      });

      return;
    }
    try {
      const response = await axios.get(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${MAPBOX_TOKEN}`,
      );

      const placeName = response.data.features[0].place_name;
      console.log(response.data, 'datares');

      setNewPlace({
        latitude: lat,
        longitude: lng,
        placeName: placeName,
      });
      place = placeName;
      finalLat = lat;
      finalLng = lng;
      openSnackbar({
        message: `Direction sélectionnée : ${placeName}`,
        severity: 'info',
      });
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

  console.log('here');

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
        </Source>
      </ReactMapGL>
    </div>
  );
};

const Employment = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const opensnack = useContext(SnackBarContext);
  const [isMapOpen, setisMapOpen] = useState(false);

  const [selectedEmployment, setSelectedEmployment] =
    useState<Employment | null>(null);
  const openModal = (item: Employment) => {
    setSelectedEmployment(item);
    setIsModalOpen(true);
    console.log(item, 'item');
  };

  const closeModal = () => {
    setSelectedEmployment(null);

    setIsModalOpen(false);
  };
  const openMap = () => {
    setisMapOpen(true);
  };
  const closeMap = () => {
    setisMapOpen(false);
  };
  useEffect(() => {
    // Perform actions that depend on the updated selectedEmployment
    if (selectedEmployment) {
      console.log(selectedEmployment, 'selectedEmployment');
      // Other actions
    }
  }, [selectedEmployment]);
  const [callAddTask] = useTask({
    onCompleted: () => {
      opensnack({
        severity: 'success',
        message: `Tâche a été ajouter`,
      });

      closeModal();
    },
    onError: (error) => {
      opensnack({
        severity: 'error',
        message: 'Erreur lors de l ajout du tâche',
      });
    },
  });

  const {
    handleSubmit,
    control,
    register,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      description: '',
      taskDate: '',
      quantity: 0,
      address: '',
      employementId: '',
    },
  });

  const handleAddTask = (data: any) => {
    if (selectedEmployment && selectedEmployment.id) {
      console.log('Selected Employment:', selectedEmployment);
      const parsedQuantity = parseInt(data.quantity, 10); // Parse quantity as an integer
      const taskDate = parseISO(data.taskDate);

      callAddTask({
        variables: {
          description: data.description,
          longitude: finalLng,
          latitude: finalLat,
          quantity: parsedQuantity,
          address: place,
          taskDate: formatISO(taskDate),
          employmentId: selectedEmployment.id,
        },
      });
      reset();
    } else {
      console.error("Selected employment's ID is undefined.");
    }
  };

  const Crud = makeCrud({
    List: EMPLOYMENTS_QUERY,
    headers: [
      { title: 'ID', key: 'id', dataIndex: 'id' },

      {
        title: 'Courrier',
        render: (item) => item.courier.firstName + ' ' + item.courier.lastName,
      },
      {
        title: 'Date de début',
        render: (item) => {
          const startDate = new Date(item.startDate);
          const formattedStartDate = startDate.toLocaleDateString('en-GB'); // Change 'en-GB' to your preferred locale

          return formattedStartDate;
        },
      },
      {
        title: 'Date de fin',
        render: (item) => {
          const endDate = new Date(item.endDate);
          const formattedEndDate = endDate.toLocaleDateString('en-GB'); // Change 'en-GB' to your preferred locale

          return formattedEndDate;
        },
      },
      {
        title: 'Agrément',
        render: (item) => {
          if (item.approved) {
            return <VerifiedIcon key={item.id} css={{ color: 'green' }} />;
          }
          return <UnpublishedIcon css={{ color: 'red' }} />;
        },
      },
      {
        title: 'Agrément',
        render: (item) => {
          if (item.approved) {
            return (
              <Button
                variant="contained"
                css={{
                  width: '100px',
                  height: '34px',
                  fontSize: '10px',
                  background: '#151927',
                }}
                onClick={() => openModal(item)}
              >
                Ajouter une mission
              </Button>
            );
          }
          return (
            <Button
              variant="contained"
              css={{
                width: '100px',
                height: '34px',
                cursor: 'not-allowed !important',
                fontSize: '10px',
                '&.Mui-disabled': {
                  cursor: 'not-allowed',
                  pointerEvents: 'auto',
                },
              }}
              disabled
            >
              Ajouter une mission
            </Button>
          );
        },
      },
      {
        title: 'Contrat',
        render: (item) => {
          if (item.approved) {
            return (
              <Button
                variant="contained"
                css={{
                  width: '100px',
                  height: '34px',
                  fontSize: '10px',
                }}
              >
                Clôture l'emploi{' '}
              </Button>
            );
          }
          return (
            <Button
              variant="contained"
              css={{
                width: '100px',
                height: '34px',
                cursor: 'not-allowed !important',
                fontSize: '10px',
                '&.Mui-disabled': {
                  cursor: 'not-allowed',
                  pointerEvents: 'auto',
                },
              }}
              disabled
            >
              Clôturer l'emploi{' '}
            </Button>
          );
        },
      },
    ],
    filtersTypes: [
      [
        {
          name: 'startDate',
          type: 'date',
          label: 'Date début',
        },
        {
          name: 'endDate',
          type: 'date',
          label: 'Date fin',
        },
        {
          name: 'approved',
          type: 'checkbox',
          label: 'Agrément',
        },
      ],
    ],
    paths: [
      'id',
      'startDate',
      'endDate',
      'courier.id',
      'courier.firstName',
      'courier.lastName',
      'approved',
      'company.id',
      'company.name',
      'courier.totalRating',
    ],
    updatePaths,
    Update: UPDATE_EMPLOYMENT_MUTATION,
    Get: EMPLOYMENT_QUERY,
  });

  return (
    <>
      <div
        css={{
          marginBottom: '30px',
        }}
      >
        <div
          css={{
            marginTop: '30px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <MapsHomeWorkIcon css={{ color: '#FB6D10' }} fontSize="small" />
          <span
            css={{
              marginLeft: '5px',
              color: '#878A99',
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            {' '}
            &gt; &nbsp; Gestion des employements
          </span>{' '}
        </div>
        <div
          css={{
            display: 'flex',
            marginTop: '10px',
            flexDirection: 'column',
          }}
        >
          <span css={{ fontWeight: 'bold', fontSize: '16px' }}>
            Gestion des employements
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
      </div>
      <Crud formVariant="page" />
      <Modal
        open={isModalOpen}
        onClose={closeModal}
        css={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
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
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Your modal content */}
          <div
            css={{
              display: 'flex',
              justifyContent: 'flex-end',
              marginRight: '-20px',
            }}
          >
            <IconButton aria-label="close" onClick={closeModal} size="small">
              <CloseIcon />
            </IconButton>
          </div>{' '}
          <div css={{ marginTop: '-30px' }}>
            <div>
              <h2>Affectation d'une tâche</h2>
            </div>
            <div>
              <span css={{ color: '#707070', fontSize: '13px' }}>
                Remplissez les détails pour affecter une nouvelle tâche.
              </span>{' '}
            </div>
            <div
              css={{
                display: 'flex',
                flexDirection: 'column',
                marginTop: '10px',
              }}
            >
              <form
                css={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  flexDirection: 'column',
                }}
                onSubmit={handleSubmit(handleAddTask, () =>
                  opensnack({ message: 'Donnés invalides', severity: 'error' }),
                )}
              >
                {' '}
                <p>Ajouter une tâche Pour :</p>
                <TextField
                  size="small"
                  margin="normal"
                  type="number"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <div
                          css={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '5px',
                          }}
                        >
                          <PersonIcon />
                          {selectedEmployment?.courier.firstName +
                            ' ' +
                            selectedEmployment?.courier.lastName}
                        </div>{' '}
                        {/* Example icon */}
                      </InputAdornment>
                    ),
                  }}
                />
                <TextField
                  {...register('quantity')}
                  name="quantity"
                  label="Nombre de colis à livrer"
                  size="small"
                  margin="normal"
                  type="number"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <WorkIcon /> {/* Example icon */}
                      </InputAdornment>
                    ),
                  }}
                />
                <div css={{ display: 'flex', alignItems: 'center' }}>
                  {' '}
                  <TextField
                    {...register('address')}
                    label="Adresse de livraison"
                    size="small"
                    margin="normal"
                    css={{ width: '70%', height: '100%' }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LocationOnIcon /> {/* Example icon */}
                        </InputAdornment>
                      ),
                    }}
                    value={place}
                  />
                  <Button
                    variant="outlined"
                    color="primary"
                    css={{
                      marginLeft: '10px',
                      marginTop: '7px',
                      height: '40px',
                    }}
                    onClick={openMap}
                  >
                    Utiliser map
                  </Button>
                </div>
                <TextField
                  {...register('description')}
                  name="description"
                  label="Description"
                  size="small"
                  margin="normal"
                />
                <span css={{ marginTop: '8px' }}>Date de livraison:</span>
                <TextField
                  {...register('taskDate')}
                  name="taskDate"
                  size="small"
                  margin="normal"
                  css={{
                    width: '180px',
                  }}
                  type="date"
                />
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
                  >
                    Créer
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Modal>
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
          {' '}
          <MapboxMap />
        </div>
      </Modal>
    </>
  );
};
export default Employment;
