import React, { useContext } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import UserContext from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { Hidden } from '@mui/material';

const Header = ({ handleDrawerToggle }) => {
  const { user, setUser, profile } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    window.localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  };

  return (
    <AppBar position="static" sx={{ width: '100%' }}>
      <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
        <Typography variant="h6" noWrap component={Link} to="/dashboard" style={{ textDecoration: 'none', color: 'inherit' }}>
          Profile Application
        </Typography>
        <div style={{ flexGrow: 1 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            {user ? `Welcome ${profile?.name || 'User'}` : 'Welcome User!'}
          </Typography>
          {user && (
            <IconButton
              color="inherit"
              onClick={handleLogout}
              sx={{ display: { xs: 'none', md: 'inline-flex' } }}
            >
              Logout
            </IconButton>
          )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
