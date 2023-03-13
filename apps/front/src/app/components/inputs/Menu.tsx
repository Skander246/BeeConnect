import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';

import Autocomplete, {
  AutocompleteOption,
} from '@components/inputs/AutoComplete';
import Select from '@components/inputs/Select';
import Submit from '@components/inputs/Submit';
import Tune from '@mui/icons-material/Tune';
import { IconButton } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Popover from '@mui/material/Popover';
import TextField from '@mui/material/TextField';

export type InputProps = {
  name: string;
} & (
  | {
      type: 'autocomplete';
      label: string;
      useApi: any;
      formatOptions?: ((c: any) => AutocompleteOption) | undefined;
    }
  | { type: 'date'; label: string }
  | {
      type: 'select';
      label: string;
      options: { name: string; value: string }[];
    }
  | { type: 'checkbox'; label: string }
);

export type InputFilters = InputProps | InputProps[];

interface MenuFilter {
  filters: InputFilters[];
  anchorEL?: HTMLDivElement | null;
}

const MenuFilter = ({ filters, anchorEL }: MenuFilter) => {
  const [open, setOpen] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();
  const search = Object.fromEntries(
    [...searchParams.keys()].map((key) => [key, searchParams.get(key)]),
  ) as any;

  function getDefaultValues(
    filters: InputFilters | InputFilters[],
  ): [string, string][] {
    if (Array.isArray(filters)) {
      const result = [] as [string, string][];

      for (let i = 0; i < filters.length; i += 1) {
        const filter = filters[i];

        result.push(...getDefaultValues(filter));
      }

      return result;
    }

    return [[filters.name, search[filters.name] || '']];
  }

  const { register, control, getValues } = useForm({
    defaultValues: Object.fromEntries(getDefaultValues(filters)),
  });

  const handleSubmit = () => {
    const values = Object.fromEntries(
      Object.entries(getValues()).filter(
        ([_key, v]) => v !== '' && v !== undefined,
      ),
    );
    setSearchParams(values);
  };
  const handleClick = () => {
    setOpen(!open);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const FilterInput = (props: InputProps) => {
    switch (props.type) {
      case 'date':
        return (
          <div
            css={{
              display: 'flex',
              flex: 1,
              alignItems: 'flex-end',
            }}
          >
            <TextField
              id="date"
              {...register(props.name)}
              name={props.name}
              label={props.label}
              type="date"
              css={{ width: '100%' }}
              variant="standard"
              InputLabelProps={{
                shrink: true,
              }}
            />
          </div>
        );
      case 'autocomplete':
        return (
          <div
            css={{
              display: 'flex',
              flex: 1,
              alignItems: 'flex-end',
            }}
          >
            <Autocomplete
              name={props.name as any}
              label={props.label}
              disablePortal
              variant="standard"
              control={control}
              formatOptions={props.formatOptions}
              fullWidth={true}
              api={props.useApi}
            />
          </div>
        );

      case 'select':
        return (
          <div
            css={{
              display: 'flex',
              flex: 1,
              alignItems: 'flex-end',
            }}
          >
            <Select
              label={props.label}
              variant="standard"
              control={control}
              name={props.name as any}
              options={
                props.options.map((d) => ({
                  title: d.name,
                  value: d.value,
                })) || []
              }
              size="small"
            />
          </div>
        );
      case 'checkbox':
        return <FormControlLabel control={<Checkbox />} label={props.label} />;

      default:
        throw new Error('Unsupported type ');
    }
  };

  const id = open ? 'simple-popper' : undefined;

  return (
    <div>
      <IconButton id="basic-button" onClick={handleClick}>
        <Tune />
      </IconButton>
      {filters.length > 0 ? (
        <Popover
          id={id}
          open={open}
          onClose={handleClose}
          anchorEl={anchorEL}
          PaperProps={{
            sx: {
              maxHeight: '19.5rem',
              marginTop: '2px',
              paddingTop: '1rem',
              paddingBottom: '0.6rem',
              overflow: 'hidden',
              display: 'flex',
              width: '37rem',
              flexDirection: 'column',
              boxSizing: 'border-box',
            },
          }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left',
          }}
        >
          <div css={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
            {filters.map((filter, i) => {
              return (
                <div
                  key={i}
                  css={{
                    display: 'flex',
                    color: '#5f6368',
                    fontSize: '15px',
                    gap: '2rem',
                    padding: '10px 15px',
                  }}
                >
                  {Array.isArray(filter) ? (
                    filter.map((f) => <FilterInput key={f.name} {...f} />)
                  ) : (
                    <FilterInput {...filter} />
                  )}
                </div>
              );
            })}
          </div>

          <Submit
            css={{
              minWidth: '8rem',
              minHeight: '2.2rem',
              alignSelf: 'flex-end',
              textTransform: 'none',
              marginRight: '15px',
              fontWeight: 'bold',
              backgroundColor: '#FB6D10',
              ':hover': {
                backgroundColor: '#202944',
              },
              fontSize: '15px',
              marginTop: '1rem',
            }}
            onClick={handleSubmit}
          >
            Rechercher
          </Submit>
        </Popover>
      ) : (
        <div></div>
      )}
    </div>
  );
};

export default MenuFilter;
