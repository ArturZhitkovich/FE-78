import React, { useState } from 'react';
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Link as MuiLink,
  Toolbar,
} from '@mui/material';
import {
  Article,
  BookmarkBorder,
  Brightness4,
  Brightness7,
  Home,
  Menu as MenuIcon,
  Person,
  Search as SearchIcon,
} from '@mui/icons-material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Typography } from '../UI/Typography';
import { ProfileDialog } from '../Profile/ProfileDialog';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { logout } from '../../store/profileSlice';
import { clearTokens } from '../../api/auth';

interface HeaderProps {
  mode: 'light' | 'dark';
  toggleTheme: () => void;
}

const getInitials = (name: string): string =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'U';

export const Header: React.FC<HeaderProps> = ({ mode, toggleTheme }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.profile.user);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const displayName = user?.fullName ?? user?.username ?? '';
  const initials = getInitials(displayName);

  const goTo = (path: string) => {
    setDrawerOpen(false);
    navigate(path);
  };

  const openProfile = () => {
    setDrawerOpen(false);
    setProfileOpen(true);
  };

  const handleLogout = () => {
    clearTokens();
    dispatch(logout());
    setDrawerOpen(false);
    navigate('/');
  };

  return (
    <>
      <AppBar position="static" color="primary" elevation={0}>
        <Container maxWidth="lg">
          <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 0 }, py: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <IconButton
                color="inherit"
                size="large"
                aria-label="Open menu"
                onClick={() => setDrawerOpen(true)}
              >
                <MenuIcon fontSize="large" />
              </IconButton>
              <MuiLink component={RouterLink} to="/" underline="none" color="inherit">
                <Typography variant="h6" color="inherit" sx={{ fontWeight: 700 }}>
                  Space News
                </Typography>
              </MuiLink>
            </Box>

            <MuiLink
              component={RouterLink}
              to="/search"
              underline="none"
              color="inherit"
              sx={{
                display: 'flex', alignItems: 'center', bgcolor: 'rgba(255, 255, 255, 0.15)',
                px: 3, py: 1, borderRadius: 1, flex: 0.5,
                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.25)' }
              }}
            >
              <SearchIcon sx={{ color: 'inherit', mr: 1, fontSize: 24 }} />
              <Typography variant="body1" color="inherit" sx={{ opacity: 0.8 }}>Search...</Typography>
            </MuiLink>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Button
                onClick={() => navigate('/posts')}
                variant="text"
                color="inherit"
                sx={{ fontWeight: 600, fontSize: '1rem', display: { xs: 'none', md: 'inline-flex' } }}
              >
                ALL POSTS
              </Button>
              <IconButton onClick={toggleTheme} color="inherit" size="large" aria-label="Toggle theme">
                {mode === 'light' ? <Brightness4 fontSize="large" /> : <Brightness7 fontSize="large" />}
              </IconButton>

              {user ? (
                <Box
                  onClick={() => setProfileOpen(true)}
                  role="button"
                  tabIndex={0}
                  aria-label="Open profile"
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      setProfileOpen(true);
                    }
                  }}
                  sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }}
                >
                  <Avatar sx={{ width: 36, height: 36, bgcolor: 'secondary.main', fontSize: '0.95rem' }}>
                    {initials}
                  </Avatar>
                  <Typography
                    variant="body2"
                    sx={{ color: 'inherit', fontWeight: 600, display: { xs: 'none', sm: 'block' } }}
                  >
                    {displayName}
                  </Typography>
                </Box>
              ) : (
                <Button onClick={() => navigate('/login')} variant="text" color="inherit" sx={{ fontWeight: 600, fontSize: '1rem' }}>
                  LOG IN
                </Button>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 280 }} role="presentation">
          <Box sx={{ px: 2, py: 2 }}>
            <Typography variant="h6" color="text.primary" sx={{ fontWeight: 700 }}>
              Space News
            </Typography>
          </Box>
          <Divider />
          <List>
            <ListItemButton onClick={() => goTo('/')}>
              <ListItemIcon><Home /></ListItemIcon>
              <ListItemText primary="Home" />
            </ListItemButton>
            <ListItemButton onClick={() => goTo('/posts')}>
              <ListItemIcon><Article /></ListItemIcon>
              <ListItemText primary="All posts" />
            </ListItemButton>
            <ListItemButton onClick={() => goTo('/my-posts')}>
              <ListItemIcon><BookmarkBorder /></ListItemIcon>
              <ListItemText primary="My posts" />
            </ListItemButton>
            <ListItemButton onClick={() => goTo('/search')}>
              <ListItemIcon><SearchIcon /></ListItemIcon>
              <ListItemText primary="Search" />
            </ListItemButton>
            <ListItemButton onClick={openProfile}>
              <ListItemIcon><Person /></ListItemIcon>
              <ListItemText primary="Profile" />
            </ListItemButton>
          </List>
          <Divider />
          <List>
            {user ? (
              <ListItemButton onClick={handleLogout}>
                <ListItemText primary="Log out" />
              </ListItemButton>
            ) : (
              <>
                <ListItemButton onClick={() => goTo('/login')}>
                  <ListItemText primary="Log in" />
                </ListItemButton>
                <ListItemButton onClick={() => goTo('/register')}>
                  <ListItemText primary="Sign up" />
                </ListItemButton>
              </>
            )}
          </List>
        </Box>
      </Drawer>

      <ProfileDialog open={profileOpen} onClose={() => setProfileOpen(false)} />
    </>
  );
};
