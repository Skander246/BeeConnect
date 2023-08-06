import { ReactNode, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';

import { PaginationProps } from '@components/data-display/Pagination';
import Pagination from '@components/data-display/Pagination';
import Table, {
  TableProps,
  TableItem,
  Header,
} from '@components/data-display/Table';
import MenuFilter, { InputFilters } from '@components/inputs/Menu';
import SearchInput from '@components/inputs/Search';
import Submit from '@components/inputs/Submit';
import { BORDER_RADIUS } from '@components/layout/Page';
import { MenuItem, Paper } from '@mui/material';
import Select from '@mui/material/Select';
import { useTheme } from '@mui/material/styles';

interface ListProps<T extends TableItem>
  extends TableProps<T>,
    PaginationProps {
  canCreate?: boolean;
  limit?: number;
  filters?: InputFilters[];
  onLimitChange?: (limit: number) => void;
  renderTableActions?: (row: T, index: number) => ReactNode;
}

const List = <T extends TableItem>({
  data,
  headers: headersProp,
  totalPages,
  filters = [],
  currentPage,
  onPageChange,
  canCreate = false,
  limit,
  onLimitChange,
  renderTableActions,
}: ListProps<T>) => {
  const { palette } = useTheme();
  const inputRef = useRef(null);

  const headers: Header<T>[] = useMemo(() => {
    return [
      ...headersProp,
      renderTableActions && {
        title: <div css={{ textAlign: 'center' }}>Actions</div>,
        key: '__controls__',
        render: (row: T, index: number) => {
          return (
            <div
              css={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {renderTableActions(row, index)}
            </div>
          );
        },
      },
    ].filter((header): header is Header<T> => !!header);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headersProp]);

  return (
    <Paper
      css={{
        flex: '1 1 0',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'white',
        padding: '1rem',
        borderRadius: BORDER_RADIUS,
      }}
    >
      <div
        css={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
        }}
      >
        {canCreate && (
          <Link to="add">
            <Submit
              css={{
                minHeight: '2.7rem',
                minWidth: '8rem',
                textTransform: 'none',
                fontWeight: 'bold',
                backgroundColor: '#151927',
                ':hover': {
                  backgroundColor: '#202944',
                },
                fontSize: '1rem',
              }}
            >
              Ajouter
            </Submit>
          </Link>
        )}
      </div>
      <MenuFilter anchorEL={inputRef.current} filters={[...filters]} />
      <Table
        css={{ flex: '1 1 0', border: '#D9DCE7C7' }}
        data={data}
        headers={headers}
      />
      <div
        css={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          background: 'white',
          width: '100%',
          marginTop: '1rem',
        }}
      >
        <div css={{ width: '4rem' }} />

        {totalPages ? (
          <Pagination
            css={{ alignSelf: 'flex-end' }}
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={onPageChange}
          />
        ) : null}
        <div css={{ gap: '10px', display: 'flex', alignItems: 'center' }}>
          <span
            css={{
              fontSize: '0.875rem',
              fontWeight: 'normal',
              letterSpacing: '0.01071em',
            }}
          >
            Lignes par page :
          </span>
          <Select
            onChange={(e) => {
              if (onLimitChange) {
                onLimitChange(Number(e.target.value));
              }
            }}
            css={{
              height: '2rem',
              backgroundColor: palette.grey[50],
              borderRadius: BORDER_RADIUS,
              width: '4rem',
            }}
            name="Rows per page:"
            value={limit || 10}
          >
            {[5, 10, 50].map((e) => (
              <MenuItem key={e} value={e}>
                {e}
              </MenuItem>
            ))}
          </Select>
        </div>
      </div>
    </Paper>
  );
};

export default List;
