import { Navigate, Outlet } from 'react-router-dom';
import type { ReactElement } from 'react';
import useAuth from '../hooks/useAuth';

export default function ProtectedRoute(): ReactElement {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}
