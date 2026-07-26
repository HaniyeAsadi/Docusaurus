// src/context/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import Cookies from 'js-cookie';
import { Role, USERS } from '../config/roles';
import { Unit } from '../config/units';

export interface User {
  id:       number;
  username: string;
  name:     string;
  role:     Role;
  units:    Unit[];
}

interface AuthContextType {
  user:    User | null;
  role:    string | null;
  loading: boolean;
  login:   (username: string, password: string) => { success: boolean; message?: string };
  logout:  () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser]       = useState<User | null>(null);
  const [role, setRole]       = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    try {
      const savedUser = Cookies.get('user');
      const savedRole = Cookies.get('role');
      if (savedUser && savedRole) {
        const parsedUser = JSON.parse(savedUser);

        setUser({
          ...parsedUser,
          units: parsedUser.units ?? [],
        });

        setRole(savedRole);
      }
    } catch {
      Cookies.remove('user');
      Cookies.remove('role');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (username: string, password: string): { success: boolean; message?: string } => {
    const foundUser = USERS.find(
      (u) => u.username === username && u.password === password
    );

    if (!foundUser) {
      return { success: false, message: 'Invalid username or password' };
    }

    const userData: User = {
      id:       foundUser.id,
      username: foundUser.username,
      name:     foundUser.name,
      role:     foundUser.role,
      units:    foundUser.units,
    };

    setUser(userData);
    setRole(foundUser.role);

    Cookies.set('user', JSON.stringify(userData), { expires: 7 });
    Cookies.set('role', foundUser.role,            { expires: 7 });

    return { success: true };
  };

  const logout = (): void => {
    setUser(null);
    setRole(null);
    Cookies.remove('user');
    Cookies.remove('role');
  };

  return (
    <AuthContext.Provider value={{ user, role, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// ✅ Hook
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};