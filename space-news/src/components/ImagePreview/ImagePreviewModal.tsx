import React, { useEffect } from 'react';
import { Box, Dialog, IconButton } from '@mui/material';
import { ChevronLeft, ChevronRight, Close } from '@mui/icons-material';
import { Typography } from '../UI/Typography';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { closePreview, showNextImage, showPreviousImage } from '../../store/previewSlice';

export const ImagePreviewModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const { open, items, index } = useAppSelector((state) => state.preview);
  const current = items[index];

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        dispatch(closePreview());
      }
      if (event.key === 'ArrowRight') {
        dispatch(showNextImage());
      }
      if (event.key === 'ArrowLeft') {
        dispatch(showPreviousImage());
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, dispatch]);

  if (!open || !current) {
    return null;
  }

  const hasSeveralImages = items.length > 1;

  return (
    <Dialog
      open={open}
      onClose={() => dispatch(closePreview())}
      maxWidth="md"
      fullWidth
      slotProps={{ paper: { sx: { bgcolor: 'background.paper', borderRadius: 2 } } }}
    >
      <Box sx={{ position: 'relative', p: { xs: 1.5, sm: 2.5 } }}>
        <IconButton
          aria-label="Close image preview"
          onClick={() => dispatch(closePreview())}
          sx={{ position: 'absolute', top: 8, right: 8, zIndex: 2 }}
        >
          <Close />
        </IconButton>

        {hasSeveralImages && (
          <IconButton
            aria-label="Previous image"
            onClick={() => dispatch(showPreviousImage())}
            sx={{
              position: 'absolute',
              left: { xs: 4, sm: 12 },
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 2,
              bgcolor: 'background.paper',
              boxShadow: 2,
              '&:hover': { bgcolor: 'background.paper' },
            }}
          >
            <ChevronLeft />
          </IconButton>
        )}

        <Box
          component="img"
          src={current.image}
          alt={current.title}
          sx={{
            display: 'block',
            mx: 'auto',
            maxWidth: '100%',
            maxHeight: '72vh',
            objectFit: 'contain',
            borderRadius: 1,
          }}
        />

        {hasSeveralImages && (
          <IconButton
            aria-label="Next image"
            onClick={() => dispatch(showNextImage())}
            sx={{
              position: 'absolute',
              right: { xs: 4, sm: 12 },
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 2,
              bgcolor: 'background.paper',
              boxShadow: 2,
              '&:hover': { bgcolor: 'background.paper' },
            }}
          >
            <ChevronRight />
          </IconButton>
        )}

        <Box sx={{ mt: 2, textAlign: 'center' }}>
          <Typography variant="body1" color="text.primary" sx={{ fontWeight: 600 }}>
            {current.title}
          </Typography>
          {hasSeveralImages && (
            <Typography variant="caption" color="text.secondary">
              {index + 1} / {items.length}
            </Typography>
          )}
        </Box>
      </Box>
    </Dialog>
  );
};
