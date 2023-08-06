import { useTheme } from '@mui/material/styles';
import MuiTable from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

export interface TableItem {
  id: string;
}

export interface Header<T extends TableItem> {
  title: string | JSX.Element;
  key?: string;
  dataIndex?: keyof T;
  render?: (record: T, index: number) => React.ReactNode;
  minWidth?: number;
  align?: 'right';
}

export interface TableProps<T extends TableItem> {
  headers: Header<T>[];
  data: T[];
  emptyComponent?: JSX.Element | string;
  onRowClick?: (row: T, index: number) => void;
  className?: string;
}

function getKey({ key, title, dataIndex }: Header<any>, index: number) {
  if (key) return key;
  if (typeof title === 'string') return title;
  if (dataIndex) return dataIndex as string;

  throw new Error(`Cannot find key for header with index ${index}`);
}

function getBorder(i: number, length: number) {
  if (i === 0) return { borderLeft: '1px solid rgba(231, 231, 231, 1)' };
  if (i === length - 1)
    return { borderRight: '1px solid rgba(231, 231, 231, 1)' };
  return {};
}

const Table = <T extends TableItem>({
  headers,
  data,
  emptyComponent = 'No data to display',
  onRowClick,
  className,
}: TableProps<T>) => {
  const { palette } = useTheme();

  if (data.length === 0)
    return (
      <div
        css={{
          flex: 1,
          padding: '2rem 0',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {emptyComponent}
      </div>
    );
  return (
    <div
      className={className}
      css={{
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        flex: '1 1 0',
      }}
    >
      <TableContainer
        css={{
          flex: '1 1 0',
          overflowY: 'auto',
        }}
      >
        <MuiTable stickyHeader>
          <TableHead
            sx={{
              backgroundColor: palette.background.paper,
            }}
          >
            <TableRow>
              {headers.map((header, i) => (
                <TableCell
                  css={{
                    fontSize: '0.775rem',
                    textAlign: 'center',
                    fontWeight: 'bold',
                    color: palette.info.main,
                    backgroundColor: 'white', // Change background color

                    borderTop: '1px solid rgba(231, 231, 231, 1)',
                    ...getBorder(i, headers.length),
                  }}
                  key={getKey(header, i)}
                  align={header.align}
                  style={{
                    minWidth: header.minWidth,
                    padding: '0.6rem',
                    paddingRight: '0.1rem',
                    paddingLeft: '0.1rem',
                  }}
                >
                  {header.title}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody
            css={{
              borderTop: `1.5px ${palette.grey[50]} solid`,
            }}
          >
            {data.map((row, index) => {
              return (
                <TableRow
                  onClick={() => {
                    if (onRowClick) {
                      onRowClick(row, index);
                    }
                  }}
                  hover={Boolean(onRowClick)}
                  tabIndex={-1}
                  key={row.id}
                  css={{
                    cursor: onRowClick ? 'pointer' : 'default',
                  }}
                >
                  {headers.map((header, i) => {
                    let value: any = header.dataIndex
                      ? row[header.dataIndex]
                      : null;
                    if (header.render) {
                      value = header.render(row, i);
                    }
                    return (
                      <TableCell
                        css={{
                          fontSize: '0.875rem',
                          textAlign: 'center',
                          letterSpacing: 'normal',
                          color: palette.grey[300],
                          minHeight: '5rem',
                          ...getBorder(i, headers.length),
                        }}
                        key={getKey(header, i)}
                        align={header.align}
                        style={{
                          padding: '0.75rem',
                        }}
                      >
                        {value}
                      </TableCell>
                    );
                  })}
                </TableRow>
              );
            })}
          </TableBody>
        </MuiTable>
      </TableContainer>
    </div>
  );
};

export default Table;
