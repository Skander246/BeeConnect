import { ReactNode } from 'react';

import Check from '@mui/icons-material/CheckCircle';
import Delete from '@mui/icons-material/Delete';
import Edit from '@mui/icons-material/Edit';
import FactCheck from '@mui/icons-material/FactCheck';
import Visibility from '@mui/icons-material/Visibility';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';

type TableActionVariant = 'delete' | 'edit' | 'view' | 'closed' | 'validate';

type TableActionProp =
  | {
      variant: TableActionVariant;
      onClick?: () => void;
    }
  | { title: string; icon: ReactNode; onClick?: () => void };

function getVarianInfo(variant: TableActionVariant) {
  switch (variant) {
    case 'edit': {
      return {
        title: 'Modifier',
        icon: <Edit fontSize="small" sx={{ color: '#303f9f' }} />,
      };
    }

    case 'delete': {
      return {
        title: 'Effacer',
        icon: <Delete fontSize="small" sx={{ color: '#d32f2f' }} />,
      };
    }
    case 'view': {
      return {
        title: 'Voir map',
        icon: <Visibility fontSize="medium" sx={{ color: '#151927' }} />,
      };
    }
    case 'closed': {
      return {
        title: 'Clôturé la livraison',
        icon: <FactCheck fontSize="medium" color="success" />,
      };
    }
    case 'validate': {
      return {
        title: 'Accept package',
        icon: <Check fontSize="medium" color="success" />,
      };
    }
  }
}

function TableAction({ onClick, ...props }: TableActionProp) {
  const { title, icon } =
    'variant' in props ? getVarianInfo(props.variant) : props;

  return (
    <Tooltip title={title}>
      <IconButton
        sx={{
          padding: 0.3,
        }}
        onClick={onClick}
      >
        {icon}
      </IconButton>
    </Tooltip>
  );
}

export default TableAction;
