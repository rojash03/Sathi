import { createContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { AuthContextValue, AuthUser } from '../types/auth';

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
  initialUser?: AuthUser | null;
}

export function AuthProvider({ children, initialUser = null }: AuthProviderProps) {
  const [user, setUser] = useState(initialUser);
  const value = useMemo<AuthContextValue>(
    () => ({ user, isAuthenticated: user !== null, setUser }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;
