import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Link as MuiLink,
  Stack,
  TextField,
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Typography } from '../components/UI/Typography';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchProfile, login } from '../store/profileSlice';

export const LoginPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, loginLoading, error } = useAppSelector((state) => state.profile);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      await dispatch(login({ email: email.trim(), password })).unwrap();
      await dispatch(fetchProfile()).unwrap();
      navigate('/my-posts');
    } catch {
      // The error message is stored in Redux and shown below the form.
    }
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <Card sx={{ maxWidth: 400, width: '100%', p: 2, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h4" color="text.primary" sx={{ fontWeight: 700, mb: 1, textAlign: 'center' }}>
            Log in
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3, textAlign: 'center' }}>
            Use your TeachMeSkills account to see your posts.
          </Typography>

          {user && (
            <Alert severity="info" sx={{ mb: 2 }}>
              You are logged in as {user.fullName ?? user.username}.{' '}
              <MuiLink component={RouterLink} to="/my-posts">
                Go to My posts
              </MuiLink>
            </Alert>
          )}

          {error && !loginLoading && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                autoComplete="email"
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                autoComplete="current-password"
              />
              <Button type="submit" fullWidth variant="contained" disabled={loginLoading}>
                {loginLoading ? 'Logging in...' : 'Log in'}
              </Button>
              <Button fullWidth variant="text" onClick={() => navigate('/')}>
                Back to Home
              </Button>
            </Stack>
          </form>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 2, textAlign: 'center' }}>
            No account?{' '}
            <MuiLink component={RouterLink} to="/register">
              Sign up
            </MuiLink>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};
