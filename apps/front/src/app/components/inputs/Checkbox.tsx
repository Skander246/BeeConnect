import { memo } from 'react';

import MuiCheckbox, { CheckboxProps } from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import { Theme } from '@mui/material/styles';
import { SystemStyleObject } from '@mui/system';

interface Props extends CheckboxProps {
  className?: string;
  title?: string;
  label?: string;
  size?: any;
  fontSize?: string | number;
  labelCss?: SystemStyleObject<Theme>;
}

function Checkbox({
  title,
  size = 'medium',
  label,
  labelCss,
  ...props
}: Props) {
  return (
    <FormControlLabel
      control={<MuiCheckbox title={title} size={size} {...props} />}
      label={label}
      sx={labelCss ? { '.MuiFormControlLabel-label': labelCss } : undefined}
    />
  );
}

export default memo(Checkbox);
