// frontend/src/components/Sidebar.js

import React, { useState } from 'react';
import { List, ListItemButton, ListItemIcon, Typography, Collapse, IconButton } from '@mui/material';
import { ExpandLess, ExpandMore, AccountCircle, Work, School, CardMembership, Build, MenuBook, NoteAdd, Menu } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ sidebarOpen, handleSidebarToggle }) => {
  const [openProfile, setOpenProfile] = useState(false);

  const handleProfileClick = () => {
    setOpenProfile(!openProfile);
  };

  return (
    <div className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
      <List>
        <ListItemButton component={Link} to="/dashboard/journal">
          <ListItemIcon>
            <MenuBook />
          </ListItemIcon>
          {sidebarOpen && <Typography>Journal</Typography>}
        </ListItemButton>
        <ListItemButton component={Link} to="/dashboard/journal/new">
          <ListItemIcon>
            <NoteAdd />
          </ListItemIcon>
          {sidebarOpen && <Typography>Create New Journal Entry</Typography>}
        </ListItemButton>
        <ListItemButton onClick={handleProfileClick}>
          <ListItemIcon>
            <AccountCircle />
          </ListItemIcon>
          {sidebarOpen && <Typography>Profile</Typography>}
          {openProfile ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={openProfile} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton component={Link} to="/dashboard/profile/summary">
              <ListItemIcon>
                <AccountCircle />
              </ListItemIcon>
              {sidebarOpen && <Typography>Summary</Typography>}
            </ListItemButton>
            <ListItemButton component={Link} to="/dashboard/profile/experience">
              <ListItemIcon>
                <Work />
              </ListItemIcon>
              {sidebarOpen && <Typography>Experience</Typography>}
            </ListItemButton>
            <ListItemButton component={Link} to="/dashboard/profile/qualifications">
              <ListItemIcon>
                <School />
              </ListItemIcon>
              {sidebarOpen && <Typography>Qualifications</Typography>}
            </ListItemButton>
            <ListItemButton component={Link} to="/dashboard/profile/certificates">
              <ListItemIcon>
                <CardMembership />
              </ListItemIcon>
              {sidebarOpen && <Typography>Certificates</Typography>}
            </ListItemButton>
            <ListItemButton component={Link} to="/dashboard/profile/skills">
              <ListItemIcon>
                <Build />
              </ListItemIcon>
              {sidebarOpen && <Typography>Skills</Typography>}
            </ListItemButton>
          </List>
        </Collapse>
        <ListItemButton onClick={handleSidebarToggle}>
          <ListItemIcon>
            <Menu />
          </ListItemIcon>
          {sidebarOpen && <Typography>Toggle Sidebar</Typography>}
        </ListItemButton>
      </List>
    </div>
  );
};

export default Sidebar;
