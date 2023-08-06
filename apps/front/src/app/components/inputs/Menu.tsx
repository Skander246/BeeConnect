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
              alignItems: 'center',
            }}
          >
            <Autocomplete
              name={props.name as any}
              label="rechercher"
              disablePortal
              variant="outlined"
              control={control}
              formatOptions={props.formatOptions}
              fullWidth={true}
              size="small"
              freeSolo={true as any}
              sx={{
                '& .MuiOutlinedInput-notchedOutline': {
                  border: 'none', // Remove the border
                },
                width: '600px',
              }}
              api={props.useApi}
            />
            <div
              css={{
                borderLeft: '1.5px solid #D9DCE7C7',
                height: '40px',
              }}
            ></div>
          </div>
        );

      case 'select':
        return (
          <div
            css={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Select
              label={props.label}
              variant="outlined"
              control={control}
              name={props.name as any}
              options={
                props.options.map((d) => ({
                  title: d.name,
                  value: d.value,
                })) || []
              }
              sx={{
                width: '170px',
              }}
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
    <div
      css={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      {/* <IconButton id="basic-button" onClick={handleClick}>
        <Tune />
      </IconButton> */}
      {filters.length > 0 ? (
        <div
          css={{
            background: 'white',
            border: '1px solid #D9DCE7C7',
            height: '60px',
            display: 'flex',
            borderRadius: '10px 10px 0% 0%',
            alignItems: 'center',
            width: '100%',
            flexDirection: 'row',
          }}
        >
          <div>
            {filters.map((filter, i) => {
              return (
                <div
                  key={i}
                  css={{
                    display: 'flex',
                    color: '#5f6368',
                    fontSize: '15px',
                    gap: '2rem',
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

          {/* <Submit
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
          </Submit> */}
        </div>
      ) : (
        <div></div>
      )}
    </div>
  );
};

export default MenuFilter;
