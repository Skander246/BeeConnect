import React, { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import z from 'zod';

import VehicleInformations from '@components/courier/VehicleInformation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSnackBar } from '@hooks/useSnackBar';
import { mutation } from '@libs/graphql';
import { CREATE_VEHICLE_MUTATION } from '@libs/requests/lib/vehicle/documents';
import DirectionsCarFilledOutlinedIcon from '@mui/icons-material/DirectionsCarFilledOutlined';
import { Button, Modal, TextField } from '@mui/material';

const schema = z
  .object({
    brandId: z.string(),
    modelId: z.string(),
    courierId: z.string(),
    capacity: z.number(),
    image: z.string(),

    registrationNumber: z.string().min(5),
  })
  .required();

const useAddVehicle = mutation(CREATE_VEHICLE_MUTATION);

const VehicleDetails = () => {
  const [open, setOpen] = useState(false);
  const { openSnackbar } = useSnackBar();
  const [imageUploaded, setImageUploaded] = useState<File | null>(null);

  const [callVehicle] = useAddVehicle({
    onCompleted: () => {
      openSnackbar({
        message: 'Votre voitrue a été ajouter',
        severity: 'success',
      });
    },
    onError: (error) => {
      openSnackbar({ message: error.message, severity: 'error' });
    },
  });

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }
    console.log(file);

    // Set the File object directly as the imageUploaded state
    setImageUploaded(file);
  };

  const { handleSubmit, register, setValue, formState } = useForm({
    defaultValues: {
      image: '', // Empty string as default for image
      brandId: '1',
      modelId: '2',
      courierId: '1',
      capacity: 0,
      registrationNumber: '12ABC34',
    },
    resolver: zodResolver(schema),
  });

  const onSubmit = (variables: {
    brandId: string;
    modelId: string;
    courierId: string;
    image: string;
    capacity: number;
    registrationNumber: string;
  }) => {
    console.log('Form submitted:', variables);
    const imageBase64 = imageUploaded ? URL.createObjectURL(imageUploaded) : '';
    console.log(imageBase64, 'wa');

    callVehicle({
      variables: {
        ...variables,
        image: imageBase64,
      },
    });
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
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
        <DirectionsCarFilledOutlinedIcon
          sx={{ width: '18px', height: '18px', color: '#FB6D10' }}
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
          &gt; &nbsp; Détails des véhicules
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
          Détails des véhicules
        </span>
        <div css={{ display: 'flex', justifyContent: 'space-between' }}>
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
            onClick={handleOpen}
          >
            Modifier
          </Button>
        </div>
      </div>
      <VehicleInformations />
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
            paddingTop: '20px',
            paddingLeft: '40px',
            paddingRight: '50px',
            paddingBottom: '20px',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div>
            <h2>Ajouter votre véhicule</h2>
          </div>
          <div>
            <span css={{ color: '#707070', fontSize: '13px' }}>
              Modifiez des informations de base, comme votre nom ou votre
              adresse e-mail.
            </span>{' '}
          </div>
          <div>
            <form
              onSubmit={handleSubmit(onSubmit, (e) => {
                console.log(e);
              })}
            >
              <input
                {...register('image')}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
              <TextField
                {...register('brandId')}
                label="brand"
                fullWidth
                margin="normal"
              />
              <TextField
                {...register('modelId')}
                label="name"
                fullWidth
                margin="normal"
              />
              <TextField
                {...register('capacity')}
                label="email"
                fullWidth
                margin="normal"
              />
              <TextField
                {...register('registrationNumber')}
                label="password"
                fullWidth
                margin="normal"
              />
              <Button
                variant="contained"
                color="primary"
                fullWidth
                sx={{ mt: '2rem' }}
                type="submit"
              >
                Register
              </Button>{' '}
            </form>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default VehicleDetails;
