'use client';

// ─── Auth Context ──────────────────────────────────────────────────────────────
// Single Responsibility: manages auth state and exposes a clean interface.
// Dependency Inversion: pages depend on `useAuth()`, not localStorage directly.

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { apiPost } from './api';
import { PERMISSIONS, TOKEN_KEY, USER_KEY, type Role } from './config';

export interface TimetableUser {
  id: number;
  name: string;
  email: string;
  role: Role;
}

interface AuthState {
  user: TimetableUser | null;
  token: string | null;
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<{ user: TimetableUser }>;
  logout: () => Promise<void>;
  hasRole: (role: Role) => boolean;
  hasPermission: (permission: string) => boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readLocalStorage<T>(key: string): T | null {
  if (typeof localStorage === 'undefined') return null;
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, token: null });

  // Hydrate from localStorage on mount (client-side only)
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    const user = readLocalStorage<TimetableUser>(USER_KEY);
    if (token && user) {
      setState({ token, user });
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const response = await apiPost<{
      access_token: string;
      user: TimetableUser;
    }>('/login', { email, password }, { skipAuth: true });

    const { access_token, user } = response;
    localStorage.setItem(TOKEN_KEY, access_token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    setState({ token: access_token, user });
    return { user };
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiPost('/logout', {});
    } catch {
      // Ignore logout API failures — clean local state either way
    } finally {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      setState({ user: null, token: null });
    }
  }, []);

  const hasRole = useCallback(
    (role: Role) => state.user?.role === role,
    [state.user],
  );

  const hasPermission = useCallback(
    (permission: string) => {
      if (!state.user) return false;
      const allowed = PERMISSIONS[permission] ?? [];
      return allowed.includes(state.user.role);
    },
    [state.user],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      ...state,
      isAuthenticated: !!state.token,
      login,
      logout,
      hasRole,
      hasPermission,
    }),
    [state, login, logout, hasRole, hasPermission],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
