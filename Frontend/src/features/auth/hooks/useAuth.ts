import { useContext } from 'react';
import AuthContext from '../../../contexts/AuthContext';
import type { AuthContextValue } from '../../../types/auth';

export default function useAuth(): AuthContextValue {
  const auth = useContext(AuthContext);

  if (auth === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return auth;
}
