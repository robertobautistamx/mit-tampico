import React from 'react';
import { Box, CircularProgress } from '@mui/material';
import { Navigate, useLocation } from 'react-router-dom';
import { useLogin } from '../hooks/useLogin';

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, loading } = useLogin();
  const location = useLocation();

  if (loading && !user) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'background.default',
        }}
      >
        <CircularProgress size={34} />
      </Box>
    );
  }

  if (!user) return <Navigate to="/" state={{ from: location }} replace />;
  return <>{children}</>;
}
