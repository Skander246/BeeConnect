import React, { useEffect, useState, useRef, useContext } from 'react';
import { useForm } from 'react-hook-form';

import DriveEtaIcon from '@mui/icons-material/DriveEta'; // Import the Material-UI icon
import EditIcon from '@mui/icons-material/Edit'; // Import the Material-UI edit icon
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

interface VehicleInformationsProps {
  brand?: string[];
  model?: string;
  capacity?: string;
  registrationNumber?: boolean;
}

const VehicleInformations = (props: VehicleInformationsProps) => {
  return (
    <div css={{ display: 'flex', marginTop: '30px' }}>
      <div
        css={{
          width: '70%',
          height: '600px',
          padding: '25px',
          display: 'flex',
          position: 'relative',
          borderRadius: '20px',
          border: '1px solid #1519271A',
        }}
      >
        <div
          css={{
            position: 'relative',
            display: 'flex',
          }}
        >
          <div
            css={{
              borderRadius: '20px',
              border: '1px solid #1519271A',
              padding: '28px',
              height: '300px',
            }}
          >
            <img
              src="../../../assets/carTest.jpeg"
              alt="Car"
              css={{ width: '100%', height: '100%', borderRadius: '8px' }}
            />
          </div>

          <button
            css={{
              position: 'relative',
              height: '27px',
              width: '27px',
              padding: '6px',
              backgroundColor: 'transparent',
              border: '1px solid #D9DCE7',
              borderRadius: '10px',
              marginTop: '5px',
              marginLeft: '-35px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
            }}
          >
            <EditOutlinedIcon />
          </button>
        </div>
        <div
          css={{ display: 'flex', flexDirection: 'column', marginLeft: '20px' }}
        >
          <div css={{ marginBottom: '10px' }}>
            {/* Car Brand */}
            <strong>Brand:</strong> start
          </div>
          <div css={{ marginBottom: '10px' }}>
            {/* Car Model */}
            <strong>Model:</strong> start
          </div>
          <div css={{ marginBottom: '10px' }}>
            {/* Car Capacity */}
            <strong>Capacity:</strong> start
          </div>
          <div css={{ marginBottom: '10px' }}>
            {/* Car Registration Number */}
            <strong>Registration Number:</strong> start
          </div>
        </div>
        {/* Additional car information can be added here */}
      </div>
      <div
        css={{
          width: '28%',
          height: '150px',
          borderRadius: '20px',
          border: '1px solid #1519271A',
          marginLeft: '20px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        hi
      </div>
    </div>
  );
};

export default VehicleInformations;
