// frontend/src/components/Layout.js

import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import Box from '@mui/material/Box';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateRows: 'auto 1fr auto',
        gridTemplateColumns: sidebarOpen ? '240px 1fr' : '60px 1fr',
        gridTemplateAreas: `
          "header header"
          "sidebar content"
          "footer footer"
        `,
        height: '100vh',
      }}
    >
      <Box sx={{ gridArea: 'header', zIndex: 2 }}>
        <Header handleDrawerToggle={handleSidebarToggle} />
      </Box>
      <Box sx={{ gridArea: 'sidebar', backgroundColor: '#f5f5f5', borderRight: '1px solid #ddd', zIndex: 1 }}>
        <Sidebar sidebarOpen={sidebarOpen} />
      </Box>
      <Box sx={{ gridArea: 'content', p: 3, overflowY: 'auto' }}>
        {children}
      </Box>
      <Box sx={{ gridArea: 'footer', backgroundColor: '#f1f1f1', textAlign: 'center', p: 2, borderTop: '1px solid #ddd' }}>
        Version 1.0.0 | {new Date().toLocaleString()}
      </Box>
    </Box>
  );
};

export default Layout;
