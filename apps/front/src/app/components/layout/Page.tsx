import { useState } from 'react';

import { useTheme } from '@mui/material/styles';

import Header from './Header';

export const MAIN_PADDING = '1.5rem';
export const BORDER_RADIUS = '0.25rem';

interface PageProps {
  children: React.ReactNode;
  title?: React.ReactNode;
}

export default function Page({ children }: PageProps) {
  const { palette } = useTheme();
  const [navbarOpen, setNavbarOpen] = useState(true);

  return (
    <div
      css={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100vh',
        backgroundColor: palette.grey[200],
      }}
    >
      <Header onMenuToggle={() => setNavbarOpen(!navbarOpen)} />
      <div
        css={{
          display: 'flex',
          flexDirection: 'row',
          flex: '1 1 auto',
        }}
      >
        <main
          css={{
            overflow: 'auto',
            backgroundColor: palette.grey[200],
            flex: '1 1 auto',
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            paddingBottom: '1.5rem',
            paddingRight: '1.5rem',
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
