import React, { useEffect, useState, useContext } from 'react';
import { useForm } from 'react-hook-form';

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
interface CourierSecurityInformationProps {
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  password?: string;
  disponibility?: boolean;
}

const useCourier = mutation(UPDATE_COURIER_MUTATION);
const useGovernorates = query(GOVERNORATES_QUERY, ['name', 'id']);
const useGetCourier = lazyQuery(COURIER_BY_USER_ID_QUERY);

const SecurityInformation = (props: CourierSecurityInformationProps) => {
  const [open, setOpen] = useState(false);
  const [additionalModalOpen, setAdditionalModalOpen] = useState(false);
  const [callGetCourier, { data: courierData }] = useGetCourier();
  const user = useUser();

  const opensnack = useContext(SnackBarContext);
  const { data: governorates } = useGovernorates();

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

  const selectedGovernorateNames = selectedStates.map((state) => {
    const governorate = governorates?.governorates.data.find(
      (governorate: any) => governorate.name === state,
    );
    return governorate?.id || '';
  });

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm();
  useEffect(() => {
    if (props.phoneNumber) {
      register('phoneNumber', {
        required: 'Le numéro de téléphone est requis',
      });
    }
    if (props.firstName) {
      register('firstName', {
        required: 'Le prénom est requis',
      });
    }
    if (props.lastName) {
      register('lastName', {
        required: 'Le nom est requis',
      });
    }
  }, [props.firstName, props.lastName, props.phoneNumber, register]);
  console.log('Selected Governorate Names:', selectedGovernorateNames);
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

  const handleOpen = () => {
    setOpen(true);
  };
  console.log(governorates);

  const handleClose = () => {
    setOpen(false);
  };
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
          <p css={{ fontWeight: 'bold' }}>
            {courierData?.courierByUserId.governorates.map((e) => (
              <span key={e.id}>{e.name}&nbsp;</span>
            ))}
          </p>
          <p css={{ fontSize: '15px' }}>
            {props.disponibility ? 'Disponible' : 'Non disponible'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SecurityInformation;
