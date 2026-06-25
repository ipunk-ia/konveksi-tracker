'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthContextType } from '@/lib/types';
import { mockUsers, getCurrentUser, setCurrentUser, clearCurrentUser } from '@/lib/mock-data';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = getCurrentUser();
    setUser(storedUser);
    setIsLoading(false);
  }, []);

  const login = async (selectedUser: User): Promise<void> => {
    setUser(selectedUser);
    setCurrentUser(selectedUser);
  };

  const logout = (): void => {
    setUser(null);
    clearCurrentUser();
  };

  return (
    <AuthContext.Provider value={{ user, currentUser: user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}