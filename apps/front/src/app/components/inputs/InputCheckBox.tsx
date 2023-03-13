import { memo } from 'react';
import { Control, FieldValues, Path, useController } from 'react-hook-form';

import { EmotionJSX } from '@emotion/react/types/jsx-namespace';
import Checkbox, { CheckboxProps } from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel, { FormControlLabelProps } from '@mui/material/FormControlLabel';

interface Props<T extends FieldValues>
  extends Omit<CheckboxProps, 'variant'> {
  control: Control<T>;
  name: Path<T>;
  text?: string;
  labelPlacement?: 'end' | 'start' | 'top' | 'bottom';
}

function InputCheckbox<T extends FieldValues & FormControlLabelProps>({
  className,
  control,
  name,
  text,
  labelPlacement,
  ...props
}: Props<T>) {
  const { field } = useController({ control, name });
  return (
    <FormControl className={className}>
      <FormControlLabel labelPlacement={labelPlacement} control={<Checkbox
        color="primary" {...field}
        {...props} />} label={text} checked={field.value} />
    </FormControl>
  );
}

export default memo(InputCheckbox) as <T extends FieldValues>(
  p: Props<T>,
) => EmotionJSX.Element;