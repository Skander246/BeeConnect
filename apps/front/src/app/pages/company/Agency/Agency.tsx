import { useContext, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import zod from 'zod';

import Autocomplete, {
  AutocompleteOption,
} from '@components/inputs/AutoComplete';
import Submit from '@components/inputs/Submit';
import TextField from '@components/inputs/TextField';
import makeCrud, { CrudFormProps } from '@components/ui/Crud/Crud';
import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import { query } from '@libs/graphql';
import {
  CREATE_AGENCY_MUTATION,
  UPDATE_AGENCY_MUTATION,
  AGENCIES_QUERY,
  DELETE_AGENCY_MUTATION,
  AGENCY_QUERY,
} from '@libs/requests/agency/documents';
import { LOCALITIES_QUERY } from '@libs/requests/locality/documents';
import FormControl from '@mui/material/FormControl';

const useAgencies = query(AGENCIES_QUERY, ['name', 'id']);
const useLocalities = query(LOCALITIES_QUERY, ['name', 'id']);
const updatePaths = [
  'id',
  'localityId',
  'locality.name',
  'code',
  'name',
  'companyId',
] satisfies (typeof AGENCY_QUERY)['_paths'][];

interface AgenceFormProps
  extends CrudFormProps<typeof AGENCY_QUERY, typeof updatePaths> {
  onSubmit: (values: typeof CREATE_AGENCY_MUTATION._variables) => void;
}

const schema = zod.object({
  code: zod.string(),
  name: zod.string(),
  localityId: zod.string(),
  companyId: zod.string(),
});

function AgenceForm({ onSubmit, isCreate, item }: AgenceFormProps) {
  const open = useContext(SnackBarContext);
  const { data: localities } = useLocalities({
    fetchPolicy: 'network-only',
  });

  const { data: agencies } = useAgencies({
    fetchPolicy: 'network-only',
  });
  const { handleSubmit, reset, control } = useForm({
    defaultValues: {
      code: '',
      name: '',
      localityId: '',
      companyId: '',
    },
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (item) {
      reset({
        code: item.code,
        name: item.name,
        localityId: item.localityId,
        companyId: item.companyId,
      });
    }
  }, [item, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit, () =>
        open({ message: 'Donnés invalides', severity: 'error' }),
      )}
      css={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <h2
        css={{
          marginBottom: '3rem',
          textAlign: 'center',
          fontSize: '1.75rem',
          fontWeight: 'bold',
        }}
      >
        {isCreate ? 'Ajouter une agence ' : 'Modifier une agence'}
      </h2>
      <div
        css={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          gap: '1rem',
          overflowX: 'hidden',
          paddingTop: '0.5rem',
        }}
      >
        <TextField
          color="primary"
          label="Code"
          disabled={!isCreate}
          control={control}
          name="code"
          type="text"
        />

        <TextField control={control} name="name" type="text" label="Name" />
        <FormControl fullWidth style={{ width: '100%' }}>
          <Autocomplete
            name="localityId"
            label="Localité"
            variant="outlined"
            control={control}
            fullWidth={true}
            api={useLocalities}
          />
        </FormControl>
      </div>

      <Submit
        css={{ marginTop: '1rem' }}
        color="primary"
        type="submit"
        fullWidth
        variant="contained"
      >
        Soumettre
      </Submit>
    </form>
  );
}

const Crud = makeCrud({
  List: AGENCIES_QUERY,
  headers: [
    { title: 'ID', key: 'id', dataIndex: 'id' },
    { title: 'Code', key: 'code', dataIndex: 'code' },
    { title: 'Name', key: 'Name', dataIndex: 'name' },
  ],

  Create: CREATE_AGENCY_MUTATION,
  filtersTypes: [
    [
      {
        name: 'client',
        type: 'autocomplete',
        label: 'Client',
        useApi: useLocalities,
      },
      {
        type: 'select',
        name: 'status',
        label: 'Statut',
        options: [
          { name: 'En cours', value: 'PENDING' },
          { name: 'Annulé', value: 'CANCELED' },
          { name: 'Livré', value: 'DONE' },
        ],
      },
    ],
  ],
  Update: UPDATE_AGENCY_MUTATION,
  Delete: DELETE_AGENCY_MUTATION,
  Get: AGENCY_QUERY,
  paths: ['id', 'code', 'name', 'localityId', 'locality.name'],
  updatePaths,
  Form: AgenceForm,
});

export default function AgencyPage() {
  return <Crud formVariant="page" />;
}
