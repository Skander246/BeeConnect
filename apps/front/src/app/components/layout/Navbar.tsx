import { ComponentType, useContext, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { matchPath, useLocation, useNavigate } from 'react-router-dom';

import { BORDER_RADIUS } from '@components/layout/Page';
import { ROLE } from '@libs/auth';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Assessment from '@mui/icons-material/Assessment';
import AssignmentIcon from '@mui/icons-material/Assignment';
import BusinessIcon from '@mui/icons-material/Business';
import Class from '@mui/icons-material/Class';
import Dashboard from '@mui/icons-material/Dashboard';
import DriveEtaIcon from '@mui/icons-material/DriveEta';
import EventNoteIcon from '@mui/icons-material/EventNote';
import FlagIcon from '@mui/icons-material/Flag';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import LensBlurIcon from '@mui/icons-material/LensBlur';
import MapsHomeWorkIcon from '@mui/icons-material/MapsHomeWork';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PeopleIcon from '@mui/icons-material/People';
import PersonSearchIcon from '@mui/icons-material/PersonSearch';
import SettingsSuggest from '@mui/icons-material/SettingsSuggest';
import Telegram from '@mui/icons-material/Telegram';
import WorkIcon from '@mui/icons-material/Work';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import { useTheme } from '@mui/material/styles';
import { SvgIconProps } from '@mui/material/SvgIcon';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { AuthContext } from '@providers/AuthProvider';
import { LanguageContext, getPathname } from '@providers/LanguageProvider';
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
          title: 'Mes agences',
          path: '/agency',
          Icon: Telegram,
        },
        {
          title: 'Recherche des courriers',
          path: '/couriers',
          Icon: PersonSearchIcon,
        },
        {
          title: 'Section des missions ',
          path: '/missions',
          Icon: LensBlurIcon,
        },
        {
          title: 'Gestion des employements ',
          path: '/employements',
          Icon: MapsHomeWorkIcon,
        },
        {
          title: 'Gestion des couriers ',
          path: '/couriersManagement',
          Icon: PeopleIcon,
        },
        {
          title: 'Reclamations ',
          path: '/reclamation',
          Icon: FlagIcon,
        },
      ],
      path: '/',
      Icon: Assessment,
      title: 'Tableau de bord',
    },
  ],
  [ROLE.ADMIN]: [
    {
      paths: [
        {
          title: 'Tableau de bord',
          path: '/dashboard',
          Icon: Assessment,
        },
        {
          title: 'Gestion des utilisateurs',
          path: '/users',
          Icon: PeopleIcon,
        },
        {
          title: 'Gestion des entreprises',
          path: '/companies',
          Icon: BusinessIcon,
        },
        {
          title: 'Gestion des coursiers',
          path: '/couriers',
          Icon: PeopleIcon,
        },
        {
          title: 'Gestion des rapports',
          path: '/reports',
          Icon: FlagIcon,
        },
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
      ],
      path: '/',
      Icon: Assessment,
      title: 'Tableau de bord',
    },
  ],
  [ROLE.COURIER]: [
    {
      paths: [
        {
          title: 'Tableau de bord',
          path: '/dashboard',
          Icon: Dashboard,
        },
        {
          title: 'Mes emplois',
          path: '/emplois',
          Icon: WorkIcon,
        },
        {
          title: 'Tâches',
          path: '/tasks',
          Icon: AssignmentIcon,
        },
        {
          title: 'Mes missions',
          path: '/missions',
          Icon: LensBlurIcon,
        },
        {
          title: 'Planning',
          path: '/schedule',
          Icon: EventNoteIcon,
        },
        {
          title: 'Notifications',
          path: '/notifications',
          Icon: NotificationsIcon,
        },
        {
          title: 'Profile',
          path: '/profile',
          Icon: AccountCircleIcon,
        },

        {
          title: 'Détails des véhicules',
          path: '/vehicleDetails',
          Icon: DriveEtaIcon,
        },

        {
          title: "Support / Centre d'aide",
          path: '/support',
          Icon: HelpOutlineIcon,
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
        width: open ? '250px' : NAVBAR_CLOSED_WIDTH,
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
            <span css={{ fontWeight: 'Bold' }}>{user?.role}</span>{' '}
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
        <div css={{ marginTop: '60px', marginLeft: '-8px' }}>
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
                    transition: 'color 0.3s', // Add a transition for smooth color change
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
                      {/* Wrap the icon in a container */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          color: isPathSelected(path) ? '#FB6D10' : 'white',

                          opacity: open ? 1 : 1, // Keep icon clickable and adjust opacity
                          transition: 'opacity 0.3s',
                        }}
                      >
                        {Icon && <Icon />}
                      </div>
                      <Typography
                        css={{
                          color: 'inherit',
                          fontWeight: 'bold',
                          fontSize: '0.875rem',
                          fontFamily: 'sans-serif',
                          paddingLeft: '0.5rem',
                          opacity: open ? 1 : 0, // Show text if open, hide if closed
                          transition: 'opacity 0.3s',
                        }}
                      >
                        {t(title)}
                      </Typography>
                    </div>
                  </Tooltip>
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
              bottom: '10px',
              right: open ? '10px' : '110px', // Adjust right position based on sidebar width
              background: '#FB6D10',
              width: '33px',
              height: '33px',
              display: 'flex',
              borderRadius: '10%',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: '1',
              transition: 'right 0.3s',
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
