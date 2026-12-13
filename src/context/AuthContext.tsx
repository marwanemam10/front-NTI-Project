import React, { createContext, useContext, useState } from 'react';

export interface AdminUser {
  email: string;
  name: string;
  role: 'ADMIN';
  title: string;
}

interface AuthContextValue {
  user: AdminUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, rememberMe: boolean) => { success: boolean; error?: string };
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const AUTH_STORAGE_KEY = 'voxguard_admin_session';

export const DEMO_ADMIN_CREDENTIALS = {
  email: 'admin@voxguard.ai',
  password: 'Admin@2026!',
};

const ADMIN_PROFILE: AdminUser = {
  email: DEMO_ADMIN_CREDENTIALS.email,
  name: 'Sarah Jenkins',
  role: 'ADMIN',
  title: 'Call Quality Administrator',
};

function loadInitialUser(): AdminUser | null {
  try {
    const persisted = localStorage.getItem(AUTH_STORAGE_KEY) || sessionStorage.getItem(AUTH_STORAGE_KEY);
    if (!persisted) return null;
    const parsed = JSON.parse(persisted);
    if (parsed && parsed.role === 'ADMIN' && parsed.email) {
      return parsed as AdminUser;
    }
    return null;
  } catch {
    return null;
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AdminUser | null>(loadInitialUser);

  const login = (email: string, password: string, rememberMe: boolean) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (
      normalizedEmail === DEMO_ADMIN_CREDENTIALS.email.toLowerCase() &&
      password === DEMO_ADMIN_CREDENTIALS.password
    ) {
      setUser(ADMIN_PROFILE);
      const serialized = JSON.stringify(ADMIN_PROFILE);
      if (rememberMe) {
        localStorage.setItem(AUTH_STORAGE_KEY, serialized);
        sessionStorage.removeItem(AUTH_STORAGE_KEY);
      } else {
        sessionStorage.setItem(AUTH_STORAGE_KEY, serialized);
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
      return { success: true };
    }

    return {
      success: false,
      error: 'Invalid administrator email or password. Please verify your credentials and try again.',
    };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
