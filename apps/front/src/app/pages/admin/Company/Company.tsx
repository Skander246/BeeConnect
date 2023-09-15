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
  COMPANIES_QUERY,
  COMPANY_QUERY,
} from '@libs/requests/company/documents';

const updatePaths = [
  'id',
  'commercialName',
] satisfies (typeof COMPANY_QUERY)['_paths'][];

const Crud = makeCrud({
  List: COMPANIES_QUERY,
  headers: [{ title: 'ID', key: 'id', dataIndex: 'id' }],

  Get: COMPANY_QUERY,
  paths: ['id', 'commercialName'],
  updatePaths,
});

export default function CompanyPage() {
  return <Crud formVariant="page" />;
}
