import { useState } from 'react';

import { query } from '@libs/graphql';
import { COURIERS_QUERY } from '@libs/requests/courier/documents';
import { GOVERNORATES_QUERY } from '@libs/requests/governorate/documents';
import AllInclusiveIcon from '@mui/icons-material/AllInclusive';

interface GovernorateType {
  id: number;
  name: string;
  couriers: any[];
}
const useGovernorates = query(GOVERNORATES_QUERY, [
  'name',
  'id',
  'couriers.id',
  'couriers.firstName',
]);
const useCouriers = query(COURIERS_QUERY, ['firstName', 'id']);
const SearchCouriers = () => {
  const { data: govs } = useGovernorates({
    fetchPolicy: 'network-only',
  });
  const { data: couriers } = useCouriers({
    fetchPolicy: 'network-only',
  });
  const [selectedGovernorate, setSelectedGovernorate] =
    useState<GovernorateType | null>(null);
  const [clickedGovernorate, setClickedGovernorate] = useState(false);
  const [clickedGovernorateId, setClickedGovernorateId] = useState('');
  const [clickedAllCouriers, SetclickedAllCouriers] = useState(true);

  const sortedGovernorates = govs?.governorates.data.slice().sort((a, b) => {
    return b.couriers.length - a.couriers.length;
  });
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
  console.log(clickedGovernorateId);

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
            width: '25%',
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

            width: '70%',
            border: '1px solid grey',
          }}
        >
          <div>
            {clickedGovernorate ? (
              selectedGovernorate && (
                <div>
                  Couriers for {selectedGovernorate.name}:
                  {selectedGovernorate.couriers.map((courier) => (
                    <div key={courier.id}>{courier.firstName}</div>
                  ))}
                </div>
              )
            ) : (
              <div>
                <div
                  css={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '20px',
                  }}
                >
                  <AllInclusiveIcon fontSize="small" />
                  All Couriers:
                </div>

                {couriers?.couriers.data.map((courier) => (
                  <div
                    css={{
                      padding: '5px 10px 5px 10px',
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
                      }}
                    >
                      <div>{courier.firstName}</div>
                      <div>Disponibility</div>
                      <div>Numéro de télephone</div>
                      <div>{courier.firstName}</div>
                    </div>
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
