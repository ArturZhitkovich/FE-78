import React from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
} from '@mui/material';
import { Typography } from '../UI/Typography';
import { useAppSelector } from '../../store/hooks';

interface ProfileDialogProps {
  open: boolean;
  onClose: () => void;
}

const getInitials = (name: string): string =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'U';

export const ProfileDialog: React.FC<ProfileDialogProps> = ({ open, onClose }) => {
  const { user, loading, error } = useAppSelector((state) => state.profile);
  const displayName = user?.fullName ?? user?.username ?? '';

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ textAlign: 'center', fontWeight: 700 }}>Your profile</DialogTitle>
      <DialogContent>
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {!loading && error && <Alert severity="error">{error}</Alert>}

        {!loading && !error && user && (
          <Stack spacing={2} sx={{ pt: 1 }}>
            <Avatar sx={{ width: 64, height: 64, mx: 'auto', bgcolor: 'secondary.main', fontSize: '1.5rem' }}>
              {getInitials(displayName)}
            </Avatar>

            <Box>
              <Typography variant="caption" color="text.secondary">
                Name
              </Typography>
              <Typography variant="body1" color="text.primary">
                {displayName}
              </Typography>
            </Box>

            <Divider />

            <Box>
              <Typography variant="caption" color="text.secondary">
                Email
              </Typography>
              <Typography variant="body1" color="text.primary">
                {user.email}
              </Typography>
            </Box>
          </Stack>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button fullWidth variant="contained" onClick={onClose}>
          OK
        </Button>
      </DialogActions>
    </Dialog>
  );
};
