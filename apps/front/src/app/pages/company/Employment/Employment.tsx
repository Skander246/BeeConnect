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

const updatePaths = [
  'id',
  'courier.id',
  'courier.firstName',
  'startDate',
  'endDate',
] satisfies (typeof EMPLOYMENT_QUERY)['_paths'][];

const Crud = makeCrud({
  List: EMPLOYMENTS_QUERY,
  headers: [{ title: 'ID', key: 'id', dataIndex: 'id' }],
  paths: ['id', 'startDate', 'endDate'],
  updatePaths,
  Update: UPDATE_EMPLOYMENT_MUTATION,
  Get: EMPLOYMENT_QUERY,
});

export default function Employment() {
  return (
    <div>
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
      <div css={{ marginTop: '30px' }}>
        <Crud formVariant="page" />
      </div>
    </div>
  );
}
