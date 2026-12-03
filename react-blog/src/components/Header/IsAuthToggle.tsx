import { IconButton, Tooltip } from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';
import { Link } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { PATHS } from '../../paths';

export const IsAuthToggle = () => {
  const { isAuth, logout } = useAuth();

  if (!isAuth) {
    return (
      <Tooltip title="Войти">
        <IconButton color="inherit" component={Link} to={PATHS.login()}>
          <LoginIcon />
        </IconButton>
      </Tooltip>
    );
  }

  // кэш RTK Query чистит AuthProvider — при любом выходе, не только по кнопке
  return (
    <Tooltip title="Выйти">
      <IconButton color="inherit" onClick={logout}>
        <LogoutIcon />
      </IconButton>
    </Tooltip>
  );
};
