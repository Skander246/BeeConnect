import { useContext, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import zod from 'zod';

import TableAction from '@components/data-display/TableAction';
import Submit from '@components/inputs/Submit';
import TextField from '@components/inputs/TextField';
import makeCrud, { CrudFormProps } from '@components/ui/Crud/Crud';
import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import { query } from '@libs/graphql';
import {
  COMPANIES_QUERY,
  COMPANY_QUERY,
} from '@libs/requests/company/documents';
import GppBadIcon from '@mui/icons-material/GppBad';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';

const updatePaths = [
  'id',
  'commercialName',
  'user.isActive',
  'commercialName',
  'adresse',
  'phoneNumber',
] satisfies (typeof COMPANY_QUERY)['_paths'][];

const Crud = makeCrud({
  List: COMPANIES_QUERY,
  headers: [
    { title: 'ID', key: 'id', dataIndex: 'id' },
    {
      title: "Nom de l'entreprise ",
      key: 'commercialName',
      dataIndex: 'commercialName',
    },
    {
      title: 'Adresse',
      key: 'adresse',
      dataIndex: 'adresse',
    },
    {
      title: 'Télephone',
      key: 'phoneNumber',
      dataIndex: 'phoneNumber',
    },
  ],

  Get: COMPANY_QUERY,
  paths: ['id', 'commercialName', 'user.isActive', 'adresse', 'phoneNumber'],
  updatePaths,
});

export default function CompanyPage() {
  return (
    <Crud
      formVariant="page"
      renderTableActions={(item) => (
        <div>
          {!item.user.isActive && (
            <TableAction
              title="Activer ce compte"
              icon={<GppBadIcon css={{ color: 'red' }} />}
            />
          )}
          {item.user.isActive && (
            <TableAction
              title="Désactivez ce compte"
              icon={<VerifiedUserIcon css={{ color: 'green' }} />}
            />
          )}
        </div>
      )}
    />
  );
}
