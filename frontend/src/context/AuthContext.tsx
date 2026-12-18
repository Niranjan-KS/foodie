import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { authService } from '../services';
import type { User } from '../types';
type AuthValue = {
  user: User | null;
  loading: boolean;
  login: (e: string, p: string) => Promise<void>;
  register: (d: Record<string, string>) => Promise<void>;
  logout: () => void;
};
const AuthContext = createContext<AuthValue>(null!);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!localStorage.getItem('foodie_token')) {
      setLoading(false);
      return;
    }
    authService
      .me()
      .then(r => setUser(r.data.data))
      .catch(() => localStorage.removeItem('foodie_token'))
      .finally(() => setLoading(false));
  }, []);
  const save = (data: { token: string; user: User }) => {
    localStorage.setItem('foodie_token', data.token);
    setUser(data.user);
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login: async (e, p) => save((await authService.login(e, p)).data.data),
        register: async d => save((await authService.register(d)).data.data),
        logout: () => {
          localStorage.removeItem('foodie_token');
          setUser(null);
        },
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
export const useAuth = () => useContext(AuthContext);
