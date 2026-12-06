import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useLogin } from '../hooks/useLogin';

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user } = useLogin();
  const location = useLocation();
  if (!user) return <Navigate to="/" state={{ from: location }} replace />;
  return <>{children}</>;
}
