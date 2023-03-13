import { Fragment, memo } from 'react';
import { Control, FieldValues, Path, useController } from 'react-hook-form';

import { EmotionJSX } from '@emotion/react/types/jsx-namespace';
import { graphQLResult } from '@libs/graphql';
import MuiAutocomplete, { AutocompleteProps } from '@mui/material/Autocomplete';
import CircularProgress from '@mui/material/CircularProgress';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';

export interface AutocompleteOption {
  title: string;
  value: string;
}

interface Props<
  T extends FieldValues,
  Multiple extends boolean | undefined = undefined,
  DisableClearable extends boolean | undefined = undefined,
  FreeSolo extends boolean | undefined = undefined,
> extends Omit<
    AutocompleteProps<AutocompleteOption, Multiple, DisableClearable, FreeSolo>,
    'renderInput' | 'options' | 'loading'
  > {
  label: string;
  variant?: string;
  className?: string;
  fullWidth?: boolean;
  control: Control<T>;
  name: Path<T>;
  api: any;
  formatOptions?: ((item: any) => AutocompleteOption) | undefined;
}

function Autocomplete<T extends FieldValues>({
  label,
  className = '',
  fullWidth = true,
  control,
  variant = 'outlined',
  name,
  api: useApi,
  formatOptions = (d) => ({ title: d.name, value: d.id }),
  ...props
}: Props<T>) {
  const {
    field,
    fieldState: { error },
  } = useController({ control, name });

  const { data: list, loading } = useApi({ variables: {} });
  let options = [] as any[];

  if (list) {
    const apiResult: any = graphQLResult(list);

    options = apiResult?.data.map(formatOptions);
  }

  return (
    <FormControl className={className} fullWidth={fullWidth} error={true}>
      <MuiAutocomplete
        loading={loading}
        {...field}
        renderInput={(params) => {
          return (
            <TextField
              color="primary"
              variant={variant as any}
              error={!!error}
              label={label}
              helperText={error?.message}
              {...params}
              InputProps={{
                ...params.InputProps,
                endAdornment: (
                  <Fragment>
                    {loading ? (
                      <CircularProgress color="inherit" size={20} />
                    ) : null}
                    {params.InputProps.endAdornment}
                  </Fragment>
                ),
              }}
            />
          );
        }}
        options={options}
        value={options.find((item: any) => item.value === field.value) || ''}
        getOptionLabel={(option) => option.title || ''}
        onChange={(__, t) => field.onChange(t?.value)}
        isOptionEqualToValue={(option: AutocompleteOption, value: any) => {
          return option.value === value;
        }}
        {...props}
      ></MuiAutocomplete>
    </FormControl>
  );
}

export default memo(Autocomplete) as <T extends FieldValues>(
  p: Props<T>,
) => EmotionJSX.Element;
