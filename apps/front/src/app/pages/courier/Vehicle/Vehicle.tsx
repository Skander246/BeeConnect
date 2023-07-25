import React, { useEffect, useState } from 'react';

import VehicleInformations from '@components/courier/VehicleInformation';
import DirectionsCarFilledOutlinedIcon from '@mui/icons-material/DirectionsCarFilledOutlined';
import { Button } from '@mui/material';

const VehicleDetails = () => {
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
          >
            Modifier
          </Button>
        </div>
      </div>
      <VehicleInformations />
    </div>
  );
};

export default VehicleDetails;
