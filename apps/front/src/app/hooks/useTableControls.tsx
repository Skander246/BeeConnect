import { useState, useEffect } from 'react';

import { Header } from '@components/data-display/Table';
import Delete from '@mui/icons-material/Delete';
import Edit from '@mui/icons-material/Edit';
import { IconButton, Tooltip } from '@mui/material';

interface ActionInfo<T extends { id: string }> {
  validation?: boolean | ((row: T, index: number) => boolean);
  onClick: (row: T, index: number) => void;
}

function useTableControls<T extends { id: string }>(
  headers: Header<T>[],
  data: T[],
  {
    edit: editInfo,
    delete: deleteInfo,
    onMultipleDelete,
  }: {
    edit?: ActionInfo<T>;
    delete?: ActionInfo<T>;
    onMultipleDelete?: (values: string[]) => void;
  } = {},
) {
  const [values, valuesChange] = useState<{ id: string; checked: boolean }[]>(
    [],
  );

  useEffect(() => {
    valuesChange((prevValues) =>
      data.map(
        ({ id }) =>
          prevValues.find((value) => value.id === id) || {
            id,
            checked: false,
          },
      ),
    );
  }, [data]);

  function checkAll(e: React.ChangeEvent<HTMLInputElement>) {
    valuesChange(values.map(({ id }) => ({ id, checked: e.target.checked })));
  }

  function onRowCheck(e: React.ChangeEvent<HTMLInputElement>, i: number) {
    const table = [...values];
    table[i] = { ...table[i], checked: e.target.checked };
    valuesChange(table);
  }

  function validateAction(
    row: T,
    index: number,
    info?: ActionInfo<T>,
  ): info is ActionInfo<T> {
    if (!info) return false;
    if (info.validation !== undefined) {
      return typeof info.validation === 'function'
        ? info.validation(row, index)
        : info.validation;
    }
    return true;
  }

  return [
    onMultipleDelete && {
      title: values.length ? (
        <input
          type="checkbox"
          onChange={checkAll}
          checked={values.every((value) => value.checked)}
        />
      ) : (
        ''
      ),
      key: '__check__',
      render(row: T, i: number) {
        return (
          <input
            type="checkbox"
            onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
              onRowCheck(event, i)
            }
            checked={values[i] ? values[i].checked : false}
          />
        );
      },
    },
    ...headers,
    (editInfo || deleteInfo) && {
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
            {validateAction(row, index, editInfo) && (
              <Tooltip title="Modifier">
                <IconButton
                  sx={{
                    padding: 0,
                  }}
                  size="small"
                  onClick={() => editInfo.onClick(row, index)}
                >
                  <Edit fontSize="small" sx={{ color: '#00579B' }} />
                </IconButton>
              </Tooltip>
            )}
            {validateAction(row, index, deleteInfo) && (
              <Tooltip title="Effacer">
                <IconButton
                  sx={{
                    padding: 0,
                  }}
                  size="small"
                  onClick={() => deleteInfo.onClick(row, index)}
                >
                  <Delete sx={{ color: '#ef5350' }} />
                </IconButton>
              </Tooltip>
            )}
          </div>
        );
      },
    },
  ].filter(Boolean) as Header<T>[];
}

export default useTableControls;
