import { he } from 'date-fns/locale';
import { ComponentType, useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { matchPath, useLocation, useNavigate } from 'react-router-dom';

import { BORDER_RADIUS } from '@components/layout/Page';
import { ROLE } from '@libs/auth';
import Assessment from '@mui/icons-material/Assessment';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import BookmarkAdd from '@mui/icons-material/BookmarkAdd';
import Cancel from '@mui/icons-material/CancelOutlined';
import Reclamation from '@mui/icons-material/ChatBubbleOutline';
import Class from '@mui/icons-material/Class';
import Dashboard from '@mui/icons-material/Dashboard';
import DeleteSweep from '@mui/icons-material/DeleteOutline';
import DeliveryDining from '@mui/icons-material/DeliveryDining';
import DoubleArrow from '@mui/icons-material/DoubleArrow';
import FlagIcon from '@mui/icons-material/Flag';
import Home from '@mui/icons-material/Home';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import KeyboardReturn from '@mui/icons-material/KeyboardReturn';
import ListAlt from '@mui/icons-material/ListAlt';
import LocalShipping from '@mui/icons-material/LocalShipping';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import LocationCity from '@mui/icons-material/LocationCity';
import Loop from '@mui/icons-material/Loop';
import ManageAccounts from '@mui/icons-material/ManageAccounts';
import MapsHomeWorkIcon from '@mui/icons-material/MapsHomeWork';
import MenuIcon from '@mui/icons-material/Menu';
import PeopleIcon from '@mui/icons-material/People';
import PermContactCalendarIcon from '@mui/icons-material/PermContactCalendar';
import PersonOutline from '@mui/icons-material/PersonOutline';
import Address from '@mui/icons-material/Place';
import Redo from '@mui/icons-material/Redo';
import Settings from '@mui/icons-material/Settings';
import SettingsSuggest from '@mui/icons-material/SettingsSuggest';
import ShoppingCart from '@mui/icons-material/ShoppingCart';
import SignpostIcon from '@mui/icons-material/Signpost';
import Summarize from '@mui/icons-material/Summarize';
import Telegram from '@mui/icons-material/Telegram';
import Autocomplete from '@mui/material/Autocomplete';
import Fab from '@mui/material/Fab';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import { useTheme } from '@mui/material/styles';
import { SvgIconProps } from '@mui/material/SvgIcon';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { AuthContext } from '@providers/AuthProvider';
import { LanguageContext, getPathname } from '@providers/LanguageProvider';

import Logonav from '../../../assets/navLogo.png';
export const NAVBAR_WIDTH = '20.25rem';
export const NAVBAR_CLOSED_WIDTH = '4.25rem';
export const LIST_ICON_PADDING = '2rem';
export const LIST_ICON_PADDING_CHILD = '0rem';

type Path = `/${string}`;

interface Paths {
  paths: { path: Path; title: string; Icon?: ComponentType<SvgIconProps> }[];
  path: Path;
  Icon: ComponentType<SvgIconProps>;
  title: string;
}

const menuPaths: Record<ROLE, Paths[]> = {
  [ROLE.COMPANY]: [
    {
      paths: [
        {
          title: 'Tableau de bord',
          path: '/dashboard',
          Icon: Dashboard,
        },
        {
          title: 'Enlevement',
          path: '/package/pickup',
          Icon: Telegram,
        },
      ],
      path: '/dashboard',
      Icon: Assessment,
      title: 'Tableau de bord',
    },
    {
      paths: [
        {
          title: 'Liste des colis',
          path: '/package/list',
          Icon: ListAlt,
        },
        /*  {
          title: 'Corbeille',
          path: '/package/trash',
          Icon: DeleteSweep,
        }, */
        {
          title: 'Enlevement',
          path: '/package/pickup',
          Icon: Telegram,
        },
        {
          title: 'Stock',
          path: '/package/stock',
          Icon: ShoppingCart,
        },
        {
          title: 'Console',
          path: '/package/console',
          Icon: DoubleArrow,
        },
        {
          title: 'Livraison',
          path: '/package/livraison',
          Icon: LocalShipping,
        },
        {
          title: 'Advanced Tracking',
          path: '/package/tracking',
          Icon: LocalShipping,
        },
        /*  {
          title: 'Retour',
          path: '/package/return',
          Icon: Redo,
        },
        {
          title: 'Echange',
          path: '/package/exchange',
          Icon: KeyboardReturn,
        },
        {
          title: 'Debrief',
          path: '/package/debrief',
          Icon: PersonOutline,
        }, */
      ],
      Icon: Loop,
      path: '/package',
      title: 'Cycle et Colis',
    },
    {
      paths: [
        {
          title: 'Agence',
          path: '/address/agency',
          Icon: Home,
        },
        {
          title: 'Zone',
          path: '/address/area',
          Icon: LocationCity,
        },
        {
          title: 'Route',
          path: '/address/path',
          Icon: SignpostIcon,
        },
        {
          title: "Carnet d'adresse",
          path: '/address/book',
          Icon: BookmarkAdd,
        },
      ],
      path: '/address',
      Icon: Address,
      title: 'Adresses',
    },
    {
      paths: [
        {
          title: 'Collaborateur',
          path: '/settings/collaborators',
          Icon: ManageAccounts,
        },
        {
          title: 'Type de colis',
          path: '/settings/package',
          Icon: SettingsSuggest,
        },
        {
          title: 'Livreurs',
          path: '/settings/transporters',
          Icon: DeliveryDining,
        },
        {
          title: "Raison d'annulation",
          path: '/settings/cancelReason',
          Icon: Cancel,
        },
        {
          title: 'Default pricing',
          path: '/settings/default-pricing',
          Icon: AttachMoneyIcon,
        },
      ],
      path: '/settings',
      Icon: Settings,
      title: 'Paramètres',
    },
    {
      paths: [
        {
          title: 'Catégorie des réclamations',
          path: '/report/category',
          Icon: Class,
        },
        {
          title: 'Type des réclamations',
          path: '/report/type',
          Icon: SettingsSuggest,
        },
        {
          title: 'Liste des réclamations',
          path: '/report/list',
          Icon: Summarize,
        },
      ],
      path: '/report',
      Icon: Reclamation,
      title: 'Reclamations',
    },
    {
      paths: [
        {
          title: 'Client',
          path: '/client/',
          Icon: PeopleIcon,
        },
      ],
      path: '/client',
      Icon: PeopleIcon,
      title: 'client',
    },
  ],
  [ROLE.ADMIN]: [],
  [ROLE.COURIER]: [
    {
      paths: [
        {
          title: 'Tableau de bord',
          path: '/dashboard',
          Icon: Dashboard,
        },
        {
          title: 'Profile',
          path: '/profile',
          Icon: Telegram,
        },
      ],
      path: '/',
      Icon: Assessment,
      title: 'Tableau de bord',
    },
  ],
  [ROLE.ALL]: [],
  [ROLE.USER]: [],
};

interface NavbarProps {
  open: boolean;
  className?: string;
  onMenuToggle?: () => void;
}

export default function Navbar({ open, className, onMenuToggle }: NavbarProps) {
  const { user } = useContext(AuthContext);
  const navigation = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();

  const { palette, transitions } = useTheme();
  const { language } = useContext(LanguageContext);

  const addUserRoleToPathname = (pathname: string) => {
    return `/${user?.role.toLowerCase()}/${
      pathname.startsWith('/') ? pathname.slice(1) : pathname
    }`;
  };

  const isPathSelected = (path: string, end = false) => {
    const pathname = addUserRoleToPathname(getPathname(path, language));
    return matchPath({ path: pathname, end }, location.pathname);
  };

  const paths = user ? menuPaths[user.role] : [];

  const firstPath = paths.find((route) => isPathSelected(route.path, true))
    ?.paths[0].path;

  useEffect(() => {
    if (user && location.pathname === `/${user.role.toLowerCase()}`) {
      navigation(
        `/${user.role.toLowerCase()}${menuPaths[user.role][0]?.paths[0].path}`,
        { replace: true },
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, user]);

  useEffect(() => {
    if (firstPath)
      navigation(addUserRoleToPathname(getPathname(firstPath, language)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firstPath]);

  return (
    <aside
      className={className}
      css={{
        backgroundColor: 'palette.grey[200]',
        width: open ? '280px' : NAVBAR_CLOSED_WIDTH,
        flexShrink: 0,
        zIndex: 1100,
        height: '100%',
        color: palette.secondary.contrastText,
        transition: transitions.create('all'),
        overflow: 'hidden',
        alignSelf: 'stretch',
        display: 'flex',
        borderRadius: '0px 25px 0px 0px',
      }}
    >
      <List css={{ flex: 1, backgroundColor: '#151927' }}>
        <div css={{ display: 'flex', gap: '10px', height: '70px' }}>
          <div
            css={{
              display: 'flex',
              position: 'relative',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              left: '20px',
              top: '11px',
              height: '40px',
              borderRadius: '10%',
              backgroundColor: '#FB6D10',
            }}
          >
            <img
              src="../../../assets/navLogo.png"
              alt="logonav"
              css={{ width: '20px' }}
            />
          </div>
          <div
            css={{
              top: '11px',
              position: 'relative',
              marginLeft: '20px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span css={{ fontWeight: 'Bold' }}>Expéditeur</span>{' '}
            <span
              css={{
                color: '#F7F7FE',
                opacity: '0.67',
                fontSize: 'small',
              }}
            >
              ID Compte
            </span>
          </div>
        </div>
        <div css={{ marginTop: '60px' }}>
          {paths
            .find((route) => isPathSelected(route.path))
            ?.paths.map(({ title, path, Icon }) => (
              <ListItem
                css={{
                  position: 'relative',
                  paddingLeft: '1.5rem',
                  paddingRight: '1rem',
                }}
                key={title}
                disablePadding
              >
                <ListItemButton
                  onClick={() => {
                    navigation(
                      addUserRoleToPathname(getPathname(path, language)),
                    );
                  }}
                  css={{
                    borderRadius: BORDER_RADIUS,
                    padding: 0,
                    paddingRight: '0.25rem',
                    paddingTop: '0.5rem',
                    paddingBottom: '0.5rem',
                    paddingLeft: '0.5rem',
                    marginTop: '0.5rem',
                    color: isPathSelected(path) ? 'white' : '#878A99',
                    '&:hover': {
                      backgroundColor: '#D4D4D4',
                      color: palette.primary.main,
                    },
                    pointerEvents: isPathSelected(path) ? 'none' : 'all',
                  }}
                >
                  <Tooltip
                    title={t(title)}
                    key={title}
                    componentsProps={{
                      tooltip: {
                        sx: {
                          backgroundColor: '#202225',
                          padding: '0.5rem',
                          fontSize: '0.875rem',
                          fontWeight: 'bold',
                          '& .MuiTooltip-arrow': {
                            color: '#202225',
                            left: '3px !important',
                          },
                        },
                      },
                    }}
                    placement="top-end"
                    arrow
                  >
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      {' '}
                      {/* Wrap the icon and title in a container */}
                      {Icon && <Icon />}
                    </div>
                  </Tooltip>{' '}
                  <Typography
                    css={{
                      color: 'inherit',
                      fontWeight: 'bold',
                      fontSize: '0.875rem',
                      fontFamily: 'sans-serif',
                      paddingLeft: '0.5rem',
                    }}
                  >
                    {t(title)}
                  </Typography>
                </ListItemButton>
              </ListItem>
            ))}{' '}
        </div>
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
        >
          <div
            css={{
              cursor: 'pointer',
              color: '#5f6368',
              position: 'absolute',
              bottom: '17px',
              right: '17px',
              background: '#FB6D10',
              width: '33px',
              height: '33px',
              display: 'flex',
              borderRadius: '10%',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onClick={onMenuToggle}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="9"
              height="14"
              viewBox="0 0 10.949 16"
            >
              <g
                id="Groupe_151363"
                data-name="Groupe 151363"
                transform="translate(-580.025 -1107)"
              >
                <g
                  id="Groupe_151360"
                  data-name="Groupe 151360"
                  transform="translate(4.572 -3.281)"
                >
                  <path
                    id="Tracé_36538"
                    data-name="Tracé 36538"
                    d="M20333.4,1144.739a.987.987,0,0,1-.789-.4,1.059,1.059,0,0,1,.174-1.453l7.9-6.374-7.871-5.9a1.059,1.059,0,0,1-.225-1.445.98.98,0,0,1,1.4-.231l8.949,6.71a1.056,1.056,0,0,1,.029,1.654l-8.949,7.22A.979.979,0,0,1,20333.4,1144.739Z"
                    transform="translate(-19756.949 -18.458)"
                    fill="#fff"
                  />
                </g>
              </g>
            </svg>
          </div>
        </div>
      </List>
    </aside>
  );
}
