import { Route, Routes } from 'react-router-dom';
import type { ReactElement } from 'react';
import ProtectedRoute from '../features/auth/components/ProtectedRoute';
import LandingPage from '../features/landing/pages/LandingPage';

interface RouteDefinition {
  path: string;
  element: ReactElement;
}

const publicRoutes: RouteDefinition[] = [
  { path: '/', element: <LandingPage /> },
];
const protectedRoutes: RouteDefinition[] = [];

export default function AppRouter() {
  return (
    <Routes>
      {publicRoutes.map(({ path, element }) => (
        <Route key={path} path={path} element={element} />
      ))}
      <Route element={<ProtectedRoute />}>
        {protectedRoutes.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
      </Route>
    </Routes>
  );
}
