import MenuIcon from '@mui/icons-material/Menu';
import Notifications from '@mui/icons-material/Notifications';
import IconButton from '@mui/material/IconButton';
import { useTheme } from '@mui/material/styles';

import { MAIN_PADDING } from './Page';

export const HEADER_HEIGHT = '4rem';

interface HeaderProps {
  className?: string;
  onMenuToggle?: () => void;
}

export default function Header({ className, onMenuToggle }: HeaderProps) {
  const { palette } = useTheme();

  return (
    <div
      className={className}
      css={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: 'row',
        height: HEADER_HEIGHT,
        backgroundColor: 'transparent',
        paddingRight: MAIN_PADDING,
      }}
    >
      <div css={{ display: 'flex', alignItems: 'center', height: '100%' }}>
        <div
          css={{
            display: 'flex',
            width: '4.25rem',
            height: '100%',
            backgroundColor: palette.grey[100],
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
          }}
        >
          <MenuIcon
            css={{
              cursor: 'pointer',
              color: '#5f6368',
            }}
            fontSize="inherit"
            onClick={onMenuToggle}
          />
        </div>
        <span
          css={{
            fontWeight: 'bold',
            fontSize: '1.8rem',
            fontFamily: 'monospace',
            display: 'flex',
            alignItems: 'center',
            color: palette.primary.main,
            paddingLeft: '1.5rem',
          }}
        >
          BEECLICK
        </span>
      </div>
      <div css={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
        <IconButton>
          <Notifications />
        </IconButton>
      </div>
    </div>
  );
}
