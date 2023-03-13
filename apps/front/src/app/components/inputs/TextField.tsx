import { FieldError } from 'react-hook-form';

import FormControl from '@mui/material/FormControl';
import MuiTextField, { OutlinedTextFieldProps } from '@mui/material/TextField';

import makeControlledInput from './makeControlledInput';

type InputDefaultProps = Omit<
  OutlinedTextFieldProps,
  'variant' | 'error' | 'name'
> & {
  error?: FieldError;
};

function TextInput({
  className,
  fullWidth,
  error,
  label,
  ...props
}: InputDefaultProps) {
  return (
    <FormControl className={className} fullWidth={fullWidth} error={true}>
      <MuiTextField
        error={!!error}
        variant="outlined"
        color="primary"
        label={label}
        helperText={error?.message}
        {...props}
      ></MuiTextField>
    </FormControl>
  );
}

const TextField = makeControlledInput(TextInput);

export default TextField;
