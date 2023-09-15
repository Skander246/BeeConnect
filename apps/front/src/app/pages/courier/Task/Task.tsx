import { useContext, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import zod from 'zod';

import TableAction from '@components/data-display/TableAction';
import Select from '@components/inputs/Select';
import Submit from '@components/inputs/Submit';
import TextField from '@components/inputs/TextField';
import makeCrud, { CrudFormProps } from '@components/ui/Crud/Crud';
import { SnackBarContext } from '@components/ui/Crud/SnackbarProvider';
import { query, mutation } from '@libs/graphql';
import {
  CHANGE_TASK_STATUS_MUTATION,
  TASKS_QUERY,
  TASK_QUERY,
} from '@libs/requests/task/documents';
import PlayCircleFilledWhiteIcon from '@mui/icons-material/PlayCircleFilledWhite';
const useTasks = query(TASKS_QUERY, ['address', 'id']);
const useUpdateTask = mutation(CHANGE_TASK_STATUS_MUTATION);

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
    'status',
    'quantity',
    'employment.company.commercialName',
  ],
  updatePaths,
});

export default function TaskPage() {
  const opensnack = useContext(SnackBarContext);

  const [callUpdateTask] = useUpdateTask({
    onCompleted: () => {
      opensnack({
        severity: 'success',
        message: `Vous avez commencer cetter livraison`,
      });
    },
    onError: (error) => {
      opensnack({
        severity: 'error',
        message: 'Erreur lors de la modification du courier',
      });
      console.error('Error updating courier', error);
    },
  });
  const handleUpdateTask = (data: any) => {
    callUpdateTask({
      variables: {
        id: data.id,
      },
    });
  };
  return (
    <Crud
      formVariant="page"
      renderTableActions={(item) => (
        <div>
          {item.status === 'PENDING' && (
            <TableAction
              title="Commencer la livraison"
              icon={<PlayCircleFilledWhiteIcon color="primary" />}
              onClick={() => handleUpdateTask(item)}
            />
          )}
          {item.status === 'ONGOING' && <TableAction variant="view" />}
          {item.status === 'ONGOING' && <TableAction variant="closed" />}
        </div>
      )}
    />
  );
}
