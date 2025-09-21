import React from 'react';
import { Modal, Box } from '@mui/material';

function ImageModal({ open, handleClose, image }) {
  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        bgcolor: 'background.paper',
        border: 'none',
        boxShadow: 24,
        p: 2,
        borderRadius: 2,
        outline: 'none',
        maxWidth: '90vw',
        maxHeight: '90vh',
      }}>
        <img src={image} alt="Recipe" style={{ width: '100%', height: 'auto', display: 'block' }} />
      </Box>
    </Modal>
  );
}

export default ImageModal;