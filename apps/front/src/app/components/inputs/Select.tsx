import { forwardRef, Ref } from 'react';
import { FieldError, FieldValues } from 'react-hook-form';

import { EmotionJSX } from '@emotion/react/types/jsx-namespace';
import ClearIcon from '@mui/icons-material/Clear';
import { IconButton } from '@mui/material';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import MuiSelect, { SelectProps } from '@mui/material/Select';

import makeControlledInput, { InputControlProps } from './makeControlledInput';

interface Option {
  title: any;
  value: string;
}

interface Props<T = string> extends Omit<SelectProps<T>, 'error'> {
  options: Option[];
  error?: FieldError;
  onClear?: () => void;
}

const SelectInput = forwardRef(
  <T,>(
    {
      options,
      fullWidth = true,
      label,
      className,
      value,
      error,
      onClear,
      ...props
    }: Props<T>,
    ref: Ref<HTMLDivElement>,
  ) => {
    return (
      <FormControl
        className={className}
        fullWidth={fullWidth}
        error={!!error}
        size="small"
      >
        <InputLabel>{label}</InputLabel>
        <MuiSelect
          MenuProps={{ sx: { maxHeight: '20rem' } }}
          label={label}
          value={value}
          ref={ref}
          {...props}
          endAdornment={
            <IconButton
              onClick={() => {
                if (onClear) {
                  onClear();
                }
              }}
              sx={{
                display: value ? '' : 'none',
                position: 'absolute',
                right: '1.2rem',
              }}
            >
              <ClearIcon css={{ fontSize: '1.2rem' }} />
            </IconButton>
          }
        >
          {options.map((item) => (
            <MenuItem key={item.value} value={item.value}>
              {item.title}
            </MenuItem>
          ))}
        </MuiSelect>
        <FormHelperText>{error?.message}</FormHelperText>
      </FormControl>
    );
  },
);

const Select = makeControlledInput(SelectInput, (field) => ({
  onClear: () => field.onChange(''),
}));

export default Select as unknown as <V extends FieldValues, T = string>(
  p: Props<T> & (InputControlProps<V> | { name?: string }),
) => EmotionJSX.Element;
