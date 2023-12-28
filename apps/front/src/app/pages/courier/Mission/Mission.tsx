import { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import zod from 'zod';

import TableAction from '@components/data-display/TableAction';
import Submit from '@components/inputs/Submit';
import TextField from '@components/inputs/TextField';
import makeCrud, { CrudFormProps } from '@components/ui/Crud/Crud';
import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import { mutation, query } from '@libs/graphql';
import {
  MISSIONS_QUERY,
  END_MISSIONS_MUTATION,
  MISSION_QUERY,
  DELETE_MISSION_MUTATION,
  CHANGE_MISSION_STATUS_MUTATION,
  MISSIONS_FOR_COURIER_QUERY,
} from '@libs/requests/mission/documents';
import LensBlurIcon from '@mui/icons-material/LensBlur';
import PlayCircleFilledWhiteIcon from '@mui/icons-material/PlayCircleFilledWhite';
import { Button, Modal } from '@mui/material';

const updatePaths = [
  'id',
  'status',
  'address',
  'quantity',
  'date',
  'company.commercialName',
  'courier.firstName',
  'courier.lastName',
] satisfies (typeof MISSION_QUERY)['_paths'][];
const useUpdateMission = mutation(CHANGE_MISSION_STATUS_MUTATION);
const useEndMission = mutation(END_MISSIONS_MUTATION);

const Crud = makeCrud({
  List: MISSIONS_FOR_COURIER_QUERY,
  headers: [
    { title: 'ID', key: 'id', dataIndex: 'id' },
    { title: 'Adresse', key: 'address', dataIndex: 'address' },
    { title: 'Nombre de colis', key: 'quantity', dataIndex: 'quantity' },
    {
      title: 'Date de début',
      render: (item) => {
        const startDate = new Date(item.date);
        const formattedStartDate = startDate.toLocaleDateString('en-GB');

        return formattedStartDate;
      },
    },
    {
      title: 'Entreprise    ',
      render: (item) => {
        return item.company.commercialName;
      },
    },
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
  ],

  Get: MISSION_QUERY,
  Delete: DELETE_MISSION_MUTATION,
  paths: [
    'id',
    'address',
    'quantity',
    'date',
    'status',
    'company.commercialName',

    'courier.firstName',
    'courier.lastName',
  ],
  updatePaths,
});

export default function MissionsCourier() {
  const opensnack = useContext(SnackBarContext);

  const [selectedItem, setSelectedItem] = useState(null);
  const [isStartOpen, setisStartOpen] = useState(false);
  const [callUpdaeMission] = useUpdateMission({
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
  const [callEndMission] = useEndMission({
    onCompleted: () => {
      opensnack({
        severity: 'success',
        message: `Vous avez terminer cette livraison`,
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
  const openStartModal = (data: any) => {
    setSelectedItem(data);

    setisStartOpen(true);
  };
  const handleUpdateTask = (data: any) => {
    callUpdaeMission({
      variables: {
        id: data.id,
      },
    });
    closeStartModel();
  };
  const closeStartModel = () => {
    setisStartOpen(false);
  };
  const handleEndMission = (data: any) => {
    callEndMission({
      variables: {
        id: data.id,
      },
    });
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
        <LensBlurIcon css={{ color: '#FB6D10' }} fontSize="small" />
        <span
          css={{
            marginLeft: '5px',
            color: '#878A99',
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          {' '}
          &gt; &nbsp; Mes Missions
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
        <span css={{ fontWeight: 'bold', fontSize: '16px' }}>
          {' '}
          Mes Missions{' '}
        </span>
        <span
          css={{
            marginTop: '5px',

            color: '#878A99',
            fontSize: '12px',
          }}
        >
          Découvrez vos missions ici.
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
                variant="closed"
                onClick={() => handleEndMission(item)}
              />
            )}
            {item.status === 'COMPLETED' && <TableAction variant="validate" />}
          </div>
        )}
      />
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
