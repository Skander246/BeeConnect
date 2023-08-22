import { useState } from 'react';

import BookOnlineIcon from '@mui/icons-material/BookOnline';
import InventoryIcon from '@mui/icons-material/Inventory';
import { Button } from '@mui/material';
import Modal from '@mui/material/Modal';

const EmploymentInformation = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  return (
    <div
      css={{
        padding: '10px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '40px',
      }}
    >
      <div
        css={{
          background: '#FEFEFF',
          color: 'white',
          padding: '4px 8px',
          borderRadius: '5px',
          height: '260px',
          width: '200px',
          fontSize: '12px',
          fontWeight: 'bold',
          boxShadow:
            'rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset',
        }}
      >
        <div
          css={{
            display: 'flex',
            alignItems: 'center',
            flexDirection: 'column',
            justifyContent: 'center',
            fontSize: '15px',
            color: '#151927',
            padding: '5px',
          }}
        >
          <span css={{ color: 'grey' }}>Company</span>
          <span>Info Plus</span>
        </div>
        <span
          css={{
            color: 'black',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2px 2px 2px 2px',
            width: 'auto',
            borderRadius: '10px',
            marginTop: '4px',
            background: '#FB6D2C5A',
            border: '1px solid #EC6A125C',
          }}
        >
          Not approved
        </span>
        <div
          css={{
            fontSize: '14px',
            color: 'black',
          }}
        >
          <div
            css={{
              display: 'flex',
              marginTop: '8px',
              color: 'gray',
            }}
          >
            Commence :
            <span css={{ color: 'black', marginLeft: '4px' }}> 10/02/1998</span>
          </div>
          <div css={{ display: 'flex', marginTop: '10px', color: 'gray' }}>
            se termine :{' '}
            <span css={{ color: 'black', marginLeft: '4px' }}> 10/02/1998</span>
          </div>
        </div>
        <div
          css={{
            display: 'flex',
            justifyContent: 'center',
            alignItem: 'center',
          }}
        >
          <div
            css={{
              marginTop: '17px',
              cursor: 'pointer',
              width: '150px',
              height: '70px',
              background: '#f0f8ff',
              ':hover': {
                background: '#faebd7',
              },
              borderRadius: '20px',
              display: 'flex',
              justifyContent: 'center',
              fontSize: '16px',
              alignItems: 'center',
              color: 'black',
              transition: 'transform 0.3s ease-in-out',
              '&:hover': {
                transform: 'scale(1.05)',
              },
              boxShadow:
                ' rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset',
            }}
            onClick={handleOpenModal}
          >
            {' '}
            <BookOnlineIcon /> Voir détails <BookOnlineIcon />
          </div>
        </div>
      </div>{' '}
      {/* Modal */}
      <Modal
        css={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          outline: 'none',
          '&:focus': {
            outline: 'none',
            border: '0px', // Also remove the focus outline
          },
        }}
        open={modalOpen}
        onClose={handleCloseModal}
      >
        <div
          css={{
            backgroundColor: '#fff',
            display: 'flex',
            justifyContent: 'center',
            borderRadius: '20px',

            width: '500px',
            height: '400px',
            outline: 'none',
            '&:focus': {
              outline: 'none',
            },
            padding: '20px',
          }}
        >
          <div
            css={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: '90%',
            }}
          >
            {/* Your modal content */}
            <InventoryIcon css={{ color: '#FB6D10' }} />
            <div
              css={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <h3>Voulez-Vous accepter cette emplois ?</h3>
              <span css={{ fontSize: '12px', color: '#878A99' }}>
                En cliquant sur "Accepter", vous confirmez votre acceptation de
                cet emploi.
              </span>
            </div>
            <div
              css={{
                marginTop: '25px',
                width: '102%',
                height: '150px',
                background: '#F8F8F8',
                borderRadius: '20px',
              }}
            ></div>
            <div css={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              {' '}
              <Button
                variant="outlined"
                sx={{
                  width: '120px',
                  color: 'black',
                  textTransform: 'none',
                  border: '1px solid #FB6D10',
                  background: '#FB6D101A',
                  ':hover': {
                    background: '#FB6D101A', // Adjust the hover background color
                  },
                }}
                type="submit"
                onClick={handleCloseModal}
              >
                Annuler
              </Button>{' '}
              <Button
                variant="outlined"
                sx={{
                  width: '120px',
                  color: 'white',
                  textTransform: 'none',
                  border: '1px solid #FE955042',
                  background: '#FB6D10',
                  ':&hover': {
                    backgroundColor: 'red', // Adjust the hover background color
                  },
                }}
                type="submit"
                onClick={handleCloseModal}
              >
                Oui, Accepter
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default EmploymentInformation;
