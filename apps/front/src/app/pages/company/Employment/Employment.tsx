import { useNavigate } from 'react-router-dom';

import TableAction from '@components/data-display/TableAction';
import TextField from '@components/inputs/TextField';
import makeCrud, { CrudFormProps } from '@components/ui/Crud/Crud';
import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import { query } from '@libs/graphql';
import {
  EMPLOYMENTS_QUERY,
  EMPLOYMENT_QUERY,
  UPDATE_EMPLOYMENT_MUTATION,
} from '@libs/requests/employement/documents';
import MapsHomeWorkIcon from '@mui/icons-material/MapsHomeWork';
import UnpublishedIcon from '@mui/icons-material/Unpublished';
import VerifiedIcon from '@mui/icons-material/Verified';
import { Button } from '@mui/material';
const updatePaths = [
  'id',

  'startDate',
  'endDate',
] satisfies (typeof EMPLOYMENT_QUERY)['_paths'][];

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
      title: 'Approval',
      render: (item) => {
        if (item.approved) {
          return <VerifiedIcon css={{ color: 'green' }} />;
        }
        return <UnpublishedIcon css={{ color: 'red' }} />;
      },
    },
    {
      title: 'Approval',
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
  ],
  updatePaths,
  Update: UPDATE_EMPLOYMENT_MUTATION,
  Get: EMPLOYMENT_QUERY,
});

export default function Employment() {
  const navigate = useNavigate();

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
    </>
  );
}
