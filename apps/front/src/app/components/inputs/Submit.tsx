import Button, { ButtonProps } from '@mui/material/Button';

const Submit = ({ children, ...props }: ButtonProps) => {
  return (
    <Button
      css={{
        minWidth: '12rem',
        minHeight: '3.125rem',
        fontSize: '1rem',
        transition: 'all',
        transitionDuration: '0.6s',
        animationTimingFunction: 'linear',
      }}
      variant="contained"
      {...props}
    >
      {children}
    </Button>
  );
};

export default Submit;
