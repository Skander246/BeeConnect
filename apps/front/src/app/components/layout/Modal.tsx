import Box from '@mui/material/Box';
import Modal, { ModalProps as BaseModalProps } from '@mui/material/Modal';

const style = {
  position: 'absolute' as const,
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 550,
  height: 'max-content',
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
};
interface ModalProps extends BaseModalProps {
  children: React.ReactElement;
  open: boolean;
  handleClose: () => void;
}

export default function BasicModal({
  children,
  open,
  handleClose,
  ...props
}: ModalProps) {
  return (
    <div>
      <Modal
        {...props}
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>{children}</Box>
      </Modal>
    </div>
  );
}
