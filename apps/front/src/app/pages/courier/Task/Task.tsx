import { useContext, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import zod from 'zod';

import Select from '@components/inputs/Select';
import Submit from '@components/inputs/Submit';
import TextField from '@components/inputs/TextField';
import makeCrud, { CrudFormProps } from '@components/ui/Crud/Crud';
import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import { query } from '@libs/graphql';
import {
  UPDATE_TASK_MUTATION,
  CREATE_TASK_MUTATION,
  TASKS_QUERY,
  TASK_QUERY,
} from '@libs/requests/task/documents';

const useTasks = query(TASKS_QUERY, ['address', 'id']);
const updatePaths = [
  'id',
  'address',
  'description',
  'taskDate',
  'status',
  'quantity',
  'employment.company.commercialName',
] satisfies (typeof TASKS_QUERY)['_paths'][];

const Crud = makeCrud({
  List: TASKS_QUERY,
  headers: [
    { title: 'ID', key: 'id', dataIndex: 'id' },
    { title: 'Adresse', key: 'address', dataIndex: 'address' },
    { title: 'Description', key: 'description', dataIndex: 'description' },
    { title: 'Quantité', key: 'quantity', dataIndex: 'quantity' },

    {
      title: 'Date de livraison',
      render: (item) => {
        const date = new Date(item.taskDate);
        const formattedStartDate = date.toLocaleDateString('en-GB');

        return formattedStartDate;
      },
    },
    {
      title: 'Company',
      render: (item) => item.employment.company.commercialName,
    },
  ],
  Get: TASK_QUERY,
  paths: [
    'id',
    'address',
    'description',
    'taskDate',
    'quantity',
    'employment.company.commercialName',
  ],
  updatePaths,
});

export default function TaskPage() {
  return <Crud formVariant="page" />;
}
