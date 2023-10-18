import { useContext, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import zod from 'zod';

import Submit from '@components/inputs/Submit';
import TextField from '@components/inputs/TextField';
import makeCrud, { CrudFormProps } from '@components/ui/Crud/Crud';
import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import { query } from '@libs/graphql';
import {
  MISSIONS_QUERY,
  MISSION_QUERY,
  DELETE_MISSION_MUTATION,
} from '@libs/requests/mission/documents';

const updatePaths = [
  'id',
  'status',
  'address',
  'quantity',
  'date',
  'courier.firstName',
  'courier.lastName',
] satisfies (typeof MISSION_QUERY)['_paths'][];

const Crud = makeCrud({
  List: MISSIONS_QUERY,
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
      title: 'Livreur',
      render: (item) => {
        return item.courier.firstName + ' ' + item.courier.lastName;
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

    'courier.firstName',
    'courier.lastName',
  ],
  updatePaths,
});

export default function MissionsPage() {
  return <Crud formVariant="page" />;
}
