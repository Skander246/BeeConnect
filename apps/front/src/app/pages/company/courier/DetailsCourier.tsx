import format from 'date-fns/format';
import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';

import * as am4core from '@amcharts/amcharts4/core';
import * as am4maps from '@amcharts/amcharts4/maps';
import am4themes_animated from '@amcharts/amcharts4/themes/animated';
import Avatar from '@components/data-display/Avatar';
import { lazyQuery, query } from '@libs/graphql';
import { COURIER_QUERY } from '@libs/requests/lib/courier/documents';
import { RATINGS_QUERY } from '@libs/requests/lib/rating/documents';
import CropFreeIcon from '@mui/icons-material/CropFree';
import FeedIcon from '@mui/icons-material/Feed';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import PersonPinRoundedIcon from '@mui/icons-material/PersonPinRounded';
import ReviewsIcon from '@mui/icons-material/Reviews';
import Rating from '@mui/material/Rating';

interface MapProps {
  selectedStates: string[];
  setSelectedStates: React.Dispatch<React.SetStateAction<string[]>>;
}
const useRatings = lazyQuery(RATINGS_QUERY);

const useGetCourier = lazyQuery(COURIER_QUERY);

const Map = ({ selectedStates, setSelectedStates }: MapProps) => {
  const { courierId } = useParams();
  const [callGetCourier, { data: courierData }] = useGetCourier();
  const [callGetRating, { data: ratingsData }] = useRatings();

  const mapRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      if (courierId) {
        await callGetCourier({
          variables: {
            id: courierId,
          },
        });
      }
    };

    fetchData();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courierId]);

  useEffect(() => {
    setSelectedStates(
      courierData?.courier.governorates.map(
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
    chart.logo.disabled = true; // Add this line to disable the link
    polygonTemplate.tooltipText = '{name}';
    polygonTemplate.nonScalingStroke = true;
    polygonTemplate.strokeWidth = 0.5;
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
        marginTop: '20px',
        width: '100%',
        height: '470px',
      }}
    ></div>
  );
};
const DetailsCourier = () => {
  const { courierId } = useParams();
  const [callGetCourier, { data: courierData }] = useGetCourier();
  const [avatarAnchorEl, setAvatarAnchorEl] = useState<null | HTMLElement>(
    null,
  );

  const [callGetRating, { data: ratingsData }] = useRatings();

  const [selectedStates, setSelectedStates] = useState<string[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      if (courierId) {
        await callGetCourier({
          variables: {
            id: courierId,
          },
        });
      }
    };

    fetchData();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courierId]);

  return (
    <div css={{ overflow: 'auto' }}>
      <div
        css={{
          marginTop: '30px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <PersonPinRoundedIcon css={{ color: '#FB6D10' }} fontSize="small" />
        <span
          css={{
            marginLeft: '5px',
            color: '#878A99',
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          {' '}
          &gt;couriers &nbsp; &gt; les détails du courrier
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
          Détails courrier
        </span>
        <span
          css={{
            marginTop: '5px',

            color: '#878A99',
            fontSize: '12px',
          }}
        >
          Ici, vous pouvez trouver toutes les données pertinentes concernant ce
          courrier, y compris son nom, son numéro de téléphone, son statut de
          disponibilité, ses évaluations, et bien plus encore.
        </span>
      </div>
      <div
        css={{
          display: 'flex',
          gap: '10px',
          marginTop: '20px',
          fontSize: '14px',
        }}
      >
        <div css={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div
            css={{
              width: '400px',
              height: '240px',
              border: '1.2px solid #15192717',
              borderRadius: '10px',
              background: 'white',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '35px',
            }}
          >
            <div css={{ display: 'flex', justifyContent: 'space-between' }}>
              <div css={{ display: 'flex', gap: '5px' }}>
                <PersonOutlineIcon
                  css={{ color: '#FB6D10' }}
                  fontSize="small"
                />{' '}
                <span css={{ fontWeight: 'bold', marginTop: '2px' }}>
                  Courrier
                </span>
              </div>
              <div>
                <CropFreeIcon />
              </div>
            </div>
            <div css={{ display: 'flex', justifyContent: 'space-between' }}>
              <div
                css={{ display: 'flex', flexDirection: 'column', gap: '5px' }}
              >
                <span css={{ fontWeight: 'bold' }}>Nom et Prénom</span>
                <span css={{ fontWeight: 'normal', color: '#878A99' }}>
                  {courierData?.courier.firstName}{' '}
                  {courierData?.courier.lastName}
                </span>
              </div>
              <div
                css={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '5px',
                  alignItems: 'center',
                }}
              >
                <span css={{ fontWeight: 'bold' }}>Courrier code</span>
                <span
                  css={{
                    background: '#F7F7FE',
                    border: '1px solid #8CBAF787',
                    paddingLeft: '10px',
                    paddingRight: '11px',
                    fontWeight: 'lighter',
                    borderRadius: '20px',
                  }}
                >
                  CBEE{courierData?.courier.id}
                </span>
              </div>
            </div>{' '}
            <div css={{ display: 'flex', justifyContent: 'space-between' }}>
              <div
                css={{ display: 'flex', flexDirection: 'column', gap: '5px' }}
              >
                <span css={{ fontWeight: 'bold' }}>Numéro de téléphone</span>
                <span css={{ fontWeight: 'lighter', color: '#878A99' }}>
                  +216 {courierData?.courier.phoneNumber}{' '}
                </span>
              </div>
              <div
                css={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '5px',
                }}
              >
                <span css={{ fontWeight: 'bold' }}>Disponibilité</span>
                {courierData?.courier.employments.some(
                  (employment) => employment.status === 'ONGOING',
                ) ? (
                  <span
                    css={{
                      fontWeight: 'normal',
                      color: 'orange', // Display in orange when there are ongoing employments
                    }}
                  >
                    En service
                  </span>
                ) : (
                  <span
                    css={{
                      fontWeight: 'normal',
                      color: courierData?.courier.disponibility
                        ? 'green' // Display 'disponible' in green when available
                        : 'red', // Display 'Hors service' in red when not available
                    }}
                  >
                    {courierData?.courier.disponibility
                      ? 'disponible'
                      : 'Hors service'}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div
            css={{
              width: '400px',
              minHeight: '640px',
              overflow: 'auto',
              border: '1.2px solid #15192717',
              borderRadius: '10px',
              background: 'white',
              paddingLeft: '10px',
              paddingRight: '10px',
            }}
          >
            {selectedStates.length === 0 ? (
              <p css={{ color: '#707070', fontSize: '13px' }}>
                Aucun gouvernorat sélectionné pour le moment.
              </p>
            ) : (
              <>
                <p css={{ fontWeight: 'bold', fontSize: '14px' }}>
                  Régions de Service du Courrier{' '}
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
            <Map
              selectedStates={selectedStates}
              setSelectedStates={setSelectedStates}
            />
            <div
              css={{
                display: 'flex',
                marginTop: '20px',
              }}
            >
              <div
                css={{
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  css={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                  }}
                >
                  {' '}
                  <span
                    css={{
                      marginTop: '2px',
                      width: '30px',
                      height: '10px',
                      background: '#032A6A',
                    }}
                  ></span>
                  <span>Gouvernorats à la disposition du courrier</span>
                </div>
                <div
                  css={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',

                    gap: '5px',
                  }}
                >
                  {' '}
                  <span
                    css={{
                      marginTop: '2px',
                      width: '30px',
                      height: '10px',
                      background: '#67b7dc',
                    }}
                  ></span>{' '}
                  <span>Gouvernorats hors de la disponibilité du courrier</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          css={{
            width: '62%',
            minheight: '600px',
            height: 'auto',
            border: '1.2px solid #15192717',
            borderRadius: '10px',
            display: 'flex',
            flexDirection: 'column',
            padding: '10px',
          }}
        >
          <div
            css={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            {' '}
            <FeedIcon fontSize="small" css={{ color: '#FB6D10' }} />
            <p css={{ fontWeight: 'bold' }}>
              Autres informations sur le courrier
            </p>
          </div>
          <div
            css={{
              width: '100%',
              height: '200px',
              background: 'white',
              borderRadius: '20px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              css={{
                display: 'flex',
              }}
            >
              <div
                css={{
                  width: '50%',
                  borderBottom: '1.3px solid #7070701A',
                  height: '40px',
                  alignItems: 'center',
                  display: 'flex',
                  paddingLeft: '10px',
                  fontWeight: 'bold',

                  borderRight: '1.3px solid #7070701A',
                }}
              >
                Évaluation totale{' '}
              </div>
              <div
                css={{
                  width: '50%',
                  borderBottom: '1.3px solid #7070701A',
                  height: '40px',
                  alignItems: 'center',
                  display: 'flex',
                  paddingLeft: '10px',
                  borderRight: '1.3px solid #7070701A',
                  fontSize: '13px',
                }}
              >
                <Rating name="total-rating" value={3} readOnly size="small" />
              </div>{' '}
            </div>
            <div
              css={{
                display: 'flex',
              }}
            >
              <div
                css={{
                  width: '50%',
                  borderBottom: '1.3px solid #7070701A',
                  height: '40px',
                  alignItems: 'center',
                  display: 'flex',
                  paddingLeft: '10px',
                  fontWeight: 'bold',

                  borderRight: '1.3px solid #7070701A',
                }}
              >
                Jours de travail
              </div>
              <div
                css={{
                  width: '50%',
                  borderBottom: '1.3px solid #7070701A',
                  height: '40px',
                  alignItems: 'center',
                  display: 'flex',
                  paddingLeft: '10px',
                  borderRight: '1.3px solid #7070701A',
                  fontSize: '13px',
                }}
              >
                {courierData?.courier.workingDays.length === 7
                  ? 'Tous les jours'
                  : courierData?.courier.workingDays.join(', ')}
              </div>{' '}
            </div>
            <div
              css={{
                display: 'flex',
              }}
            >
              <div
                css={{
                  width: '50%',
                  borderBottom: '1.3px solid #7070701A',
                  height: '40px',
                  alignItems: 'center',
                  display: 'flex',
                  paddingLeft: '10px',
                  fontWeight: 'bold',

                  borderRight: '1.3px solid #7070701A',
                }}
              >
                Voitures informations
              </div>
              <div
                css={{
                  width: '50%',
                  borderBottom: '1.3px solid #7070701A',
                  height: '40px',
                  alignItems: 'center',
                  display: 'flex',
                  paddingLeft: '10px',
                  borderRight: '1.3px solid #7070701A',
                  fontSize: '13px',
                }}
              >
                {courierData?.courier.vehicles.map((e) => (
                  <div css={{ display: 'flex' }} key={e.id}>
                    {' '}
                    <p>{e.brand.name}/</p>
                    <p>{e.model.name}</p>
                  </div>
                ))}
              </div>{' '}
            </div>
            <div
              css={{
                display: 'flex',
              }}
            >
              <div
                css={{
                  width: '50%',
                  borderBottom: '1.3px solid #7070701A',
                  height: '40px',
                  alignItems: 'center',
                  display: 'flex',
                  paddingLeft: '10px',
                  fontWeight: 'bold',

                  borderRight: '1.3px solid #7070701A',
                }}
              >
                Nombre total des missions effectuées
              </div>
              <div
                css={{
                  width: '50%',
                  borderBottom: '1.3px solid #7070701A',
                  height: '40px',
                  alignItems: 'center',
                  display: 'flex',
                  paddingLeft: '10px',
                  borderRight: '1.3px solid #7070701A',
                  fontSize: '13px',
                }}
              >
                {
                  courierData?.courier.employments.filter(
                    (employment) => employment.status === 'COMPLETED',
                  ).length
                }{' '}
              </div>{' '}
            </div>
          </div>
          <div
            css={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            {' '}
            <ReviewsIcon
              fontSize="small"
              css={{ color: '#FB6D10', marginTop: '2px' }}
            />
            <p css={{ fontWeight: 'bold' }}>Recommandations </p>
          </div>
          <div
            css={{
              width: '100%',
              minheight: '300px',
              overflow: 'auto',
              background: 'white',
              borderRadius: '20px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {courierData?.courier.ratings.map((rating) => (
              <div
                key={rating.id}
                css={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '20px',
                }}
              >
                <div
                  css={{
                    display: 'flex',
                    gap: '8px',
                    alignItems: 'center',
                  }}
                >
                  <Avatar
                    onClick={(e) => {
                      setAvatarAnchorEl(e.currentTarget);
                    }}
                    css={{ cursor: 'pointer' }}
                    name={rating.company.commercialName}
                  />
                  <div
                    css={{
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <span css={{ fontWeight: 'bold' }}>
                      {rating.company.commercialName}
                    </span>
                    <span
                      css={{
                        fontSize: '12px',
                        color: '#8D8D8D',
                        marginTop: '3px',
                      }}
                    >
                      Le{' '}
                      {format(
                        new Date(Number(rating.createdAt)),
                        'dd MMM yyyy',
                      )}
                    </span>
                  </div>
                </div>
                <div
                  css={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    wordWrap: 'break-word',
                  }}
                >
                  <div css={{ width: '40px' }}></div>
                  <p
                    css={{
                      width: '92%',
                    }}
                  >
                    {rating.comment}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsCourier;
