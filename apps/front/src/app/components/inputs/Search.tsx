import { forwardRef } from 'react';

import Search from '@mui/icons-material/Search';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import { useTheme } from '@mui/material/styles';
import TextField from '@mui/material/TextField';

interface ChildrenProps {
  children: React.ReactNode;
}

const SearchInput = forwardRef<HTMLDivElement, ChildrenProps>(
  ({ children }, ref) => {
    const { palette } = useTheme();

    return (
      <div>
        <TextField
          ref={ref}
          size="small"
          css={{
            backgroundColor: palette.background.default,
            width: '37rem',
          }}
          label="Rechercher"
          variant="outlined"
          sx={{
            input: {
              flex: '1 1 0',
              backgroundColor: palette.background.default,
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment disablePointerEvents position="start">
                <IconButton>
                  <Search />
                </IconButton>
              </InputAdornment>
            ),

            endAdornment: (
              <InputAdornment position="end">
                <div>{children}</div>
              </InputAdornment>
            ),
          }}
        />
      </div>
    );
  },
);

export default SearchInput;
