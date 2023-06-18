import localforage from 'localforage';
import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { getToken, setToken } from '@config/apollo';
import { ROLE } from '@libs/auth';
import { mutation } from '@libs/graphql';
import { LOGOUT_MUTATION } from '@libs/requests/lib/auth/documents';
import MenuIcon from '@mui/icons-material/Menu';
import Menu, { MenuProps } from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useTheme } from '@mui/material/styles';
import { AuthContext } from '@providers/AuthProvider';

import { MAIN_PADDING } from './Page';

export const HEADER_HEIGHT = '4rem';

const useLogout = mutation(LOGOUT_MUTATION);

interface HeaderProps {
  className?: string;
  onMenuToggle?: () => void;
}

export default function Header({ className, onMenuToggle }: HeaderProps) {
  const { palette } = useTheme();
  const [avatarAnchorEl, setAvatarAnchorEl] = useState<null | HTMLElement>(
    null,
  );
  const { setUser, user } = useContext(AuthContext);

  const [logout] = useLogout({
    onCompleted: () => {
      setToken({
        accessToken: '',
        expiresIn: '',
        refreshToken: '',
        tokenType: '',
      });
      localforage.removeItem('auth');
      setUser(null);
    },
  });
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
            onClick={() => {
              if (user) {
                const token = getToken();
                logout({
                  variables: { refreshToken: token.refreshToken },
                });
              }
            }}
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
    </div>
  );
}
