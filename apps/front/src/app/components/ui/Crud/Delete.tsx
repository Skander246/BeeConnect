import { useContext } from 'react';
import { useMatch, useResolvedPath } from 'react-router-dom';
import { ZodString } from 'zod';

import { Document, LocalMutation } from '@libs/graphql';
import { DeleteVariables } from '@libs/requests/generic';
import Warning from '@mui/icons-material/Error';
import { Typography } from '@mui/material';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';

import { SnackBarContext } from './SnackbarProvider';

interface DeleteProps {
  delete: LocalMutation<
    Document<ZodString, typeof DeleteVariables, 'mutation'>,
    never
  >;
  onDone: () => void;
  onClose: () => void;
}

const Delete = ({ delete: useRemove, onClose, onDone }: DeleteProps) => {
  const { palette } = useTheme();
  const path = useResolvedPath('delete/:id');
  const match = useMatch<'id', string>(path.pathname);
  const open = useContext(SnackBarContext);

  const [remove] = useRemove({
    onCompleted: onDone,
    onError: (error) => {
      open({ message: error.message, severity: 'error' });
    },
  });

  return (
    <>
      <div
        css={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}
      >
        <div
          css={{
            display: 'flex',
            alignItems: 'center',
            color: palette.error.main,
            fontSize: '2rem',
          }}
        >
          <Warning fontSize="inherit" />
          <Typography
            css={{ marginLeft: '0.25rem' }}
            component="h3"
            variant="h3"
            fontSize="2rem"
            color="error"
          >
            Supprimer
          </Typography>
        </div>
        <div
          css={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            marginBottom: '2rem',
          }}
        >
          <Typography fontSize="1rem">
            Etes-vous sûr que vous voulez supprimer?
            <br /> Cette action ne peut pas être annulée.
          </Typography>
        </div>
      </div>
      <div
        css={{
          display: 'flex',
          gap: '1rem',
          flexDirection: 'row-reverse',
        }}
      >
        <Button
          variant="contained"
          color="error"
          onClick={() => {
            if (match?.params.id)
              remove({ variables: { ids: match.params.id.split(',') } } as any);
          }}
        >
          Supprimer
        </Button>
        <Button color="secondary" variant="contained" onClick={onClose}>
          Annulée
        </Button>
      </div>
    </>
  );
};

export default Delete;
