// frontend/src/components/SimpleLayout.js

import React from 'react';
import { Box, Container, Typography, CssBaseline } from '@mui/material';

const SimpleLayout = ({ children }) => {
  return (
    <Container component="main" maxWidth="xs">
      <CssBaseline />
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Typography component="h1" variant="h5">
          Login
        </Typography>
        {children}
      </Box>
    </Container>
  );
};

export default SimpleLayout;
