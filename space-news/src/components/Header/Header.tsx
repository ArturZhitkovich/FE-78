import React from 'react';
import { AppBar, Toolbar, Box, IconButton, Button, Container } from '@mui/material';
import { Brightness4, Brightness7, Search as SearchIcon, Menu as MenuIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { Typography } from '../UI/Typography';

interface HeaderProps {
  mode: 'light' | 'dark';
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ mode, toggleTheme }) => {
  const navigate = useNavigate();

  return (
    <AppBar position="static" color="primary" elevation={0}>
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 0 }, py: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton color="inherit" size="large" aria-label="Open menu">
              <MenuIcon fontSize="large" />
            </IconButton>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, cursor: 'pointer', color: 'inherit' }}
              onClick={() => navigate('/')}
            >
              Space News
            </Typography>
          </Box>

          <Box
            onClick={() => navigate('/search')}
            sx={{
              display: 'flex', alignItems: 'center', bgcolor: 'rgba(255, 255, 255, 0.15)',
              px: 3, py: 1, borderRadius: 1, cursor: 'pointer', flex: 0.5,
              '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.25)' }
            }}
          >
            <SearchIcon sx={{ color: 'inherit', mr: 1, fontSize: 24 }} />
            <Typography variant="body1" sx={{ color: 'inherit', opacity: 0.8 }}>Search...</Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button
              onClick={() => navigate('/posts')}
              variant="text"
              color="inherit"
              sx={{ fontWeight: 600, fontSize: '1rem' }}
            >
              ALL POSTS
            </Button>
            <IconButton onClick={toggleTheme} color="inherit" size="large" aria-label="Toggle theme">
              {mode === 'light' ? <Brightness4 fontSize="large" /> : <Brightness7 fontSize="large" />}
            </IconButton>
            <Button onClick={() => navigate('/register')} variant="text" color="inherit" sx={{ fontWeight: 600, fontSize: '1rem' }}>
              LOG IN
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};
