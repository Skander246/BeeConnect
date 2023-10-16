import localforage from 'localforage';
import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Avatar from '@components/data-display/Avatar';
import InputSelectLanguage from '@components/inputs/InputSelectLanguage';
import { getToken, setToken } from '@config/apollo';
import i18n from '@config/i18n';
import useUser from '@hooks/useUser';
import { ROLE } from '@libs/auth';
import { mutation } from '@libs/graphql';
import { LOGOUT_MUTATION } from '@libs/requests/lib/auth/documents';
import MenuIcon from '@mui/icons-material/Menu';
import Notifications from '@mui/icons-material/Notifications';
import SearchIcon from '@mui/icons-material/Search';
import { Select } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import Fade from '@mui/material/Fade';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import Menu, { MenuProps } from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useTheme } from '@mui/material/styles';
import TextField from '@mui/material/TextField';
import { AuthContext } from '@providers/AuthProvider';

import { MAIN_PADDING } from './Page';

export const HEADER_HEIGHT = '4.5rem';
const top100sFilms = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  // Add more films here
];
const useLogout = mutation(LOGOUT_MUTATION);

interface HeaderProps {
  className?: string;
}

const UserMenu = ({
  anchorEl,
  open,
  handleClose,
}: Omit<MenuProps, 'onClose'> & { handleClose: () => void }) => {
  const { setUser, user } = useContext(AuthContext);
  const navigation = useNavigate();

  const handelNavigationToProfile = () => {
    if (user?.role === ROLE.COURIER) navigation('/client/profile');
    if (user?.role === ROLE.COMPANY) navigation('/company/profile');
  };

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
    <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
      <MenuItem onClick={handelNavigationToProfile}>Profile</MenuItem>
      <MenuItem
        onClick={() => {
          if (user) {
            const token = getToken();
            logout({
              variables: { refreshToken: token.refreshToken },
            });
          }
        }}
      >
        Logout
      </MenuItem>
    </Menu>
  );
};
const languages = [
  { code: 'en', label: 'English', icon: '🇺🇸' },
  { code: 'fr', label: 'Français', icon: '🇫🇷' },
  { code: 'es', label: 'Español', icon: '🇪🇸' },
  { code: 'ar', label: 'العربية', icon: '🇸🇦' },
];
export default function Header({ className }: HeaderProps) {
  const { palette } = useTheme();
  const user = useUser();
  const [avatarAnchorEl, setAvatarAnchorEl] = useState<null | HTMLElement>(
    null,
  );
  const [language, setLanguage] = useState('fr');

  const [isSearchOpen, setSearchOpen] = useState(false);
  const handleSearchClick = () => {
    setSearchOpen(!isSearchOpen);
  };

  const handleChange = (event: any) => {
    setLanguage(event.target.value);
    i18n.changeLanguage(event.target.value);
  };

  return (
    <div
      className={className}
      css={{
        display: 'flex',
        position: 'absolute',
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: 'row',
        height: HEADER_HEIGHT,
        backgroundColor: '#FB6D10',
        paddingRight: MAIN_PADDING,
      }}
    >
      <div css={{ display: 'flex', alignItems: 'center', height: '100%' }}>
        <div
          css={{
            display: 'flex',
            width: '4.25rem',
            height: '100%',
            backgroundColor: 'palette.grey[100]',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
          }}
        ></div>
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
          BEECLICK {user?.role}
        </span>
      </div>
      <div
        css={{
          display: 'flex',
          alignItems: 'center',
          gap: '5rem',
          height: '100%',
        }}
      >
        {isSearchOpen && (
          <Fade
            in={isSearchOpen}
            style={{ transformOrigin: '0 0 0' }}
            {...(isSearchOpen ? { timeout: 2000 } : {})}
          >
            <div
              css={{
                background: 'white',
                width: '300px',
                borderRadius: '30px',
              }}
            >
              <Autocomplete
                fullWidth
                sx={{
                  background: 'white',
                }}
                size="small"
                id="free-solo-demo"
                freeSolo
                options={top100sFilms.map((option) => option.title)}
                renderInput={(params) => (
                  <TextField {...params} label="Rechercher" />
                )}
              />
            </div>
          </Fade>
        )}{' '}
        <IconButton
          css={{ display: 'flex', alignItems: 'center' }}
          onClick={handleSearchClick}
        >
          <SearchIcon css={{ color: 'white' }} />
        </IconButton>
        <div
          css={{
            display: 'flex',
            justifyContent: 'center',
            width: '180px',
            height: '100%',
            background: '#151927',
            color: 'white',
            padding: '10px',
            flexDirection: 'column',
          }}
        >
          <Select
            value={language}
            onChange={handleChange}
            sx={{ color: 'white' }}
          >
            {languages.map((option) => (
              <MenuItem key={option.code} value={option.code}>
                {option.icon} {option.label}
              </MenuItem>
            ))}
          </Select>
        </div>{' '}
        <IconButton
          css={{
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Notifications
            css={{
              color: 'white',
            }}
          />{' '}
          <p
            css={{
              display: 'flex',
              alignItems: 'center',
              fontSize: '15px',
              color: 'white',
              marginLeft: '5px',
            }}
          >
            Notifications
          </p>
        </IconButton>
        {user && (
          <Avatar
            onClick={(e) => {
              setAvatarAnchorEl(e.currentTarget);
            }}
            css={{ cursor: 'pointer' }}
            name={user.username}
          />
        )}
      </div>
      <UserMenu
        handleClose={() => setAvatarAnchorEl(null)}
        anchorEl={avatarAnchorEl}
        open={Boolean(avatarAnchorEl)}
      />
    </div>
  );
}
