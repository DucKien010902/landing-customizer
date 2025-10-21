'use client';

import { useState, useEffect } from 'react';

interface User {
  id: string;
  username: string;
  email: string;
  phoneNumber: string;
  role: string;
  isActive: boolean;
  canAccessCustomize: boolean;
  lastLogin: string;
}

export function useRole() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUserData = () => {
      const userData = localStorage.getItem('user');
      
      if (userData && userData !== 'undefined' && userData !== 'null') {
        try {
          const parsedUser = JSON.parse(userData);
          setUser(parsedUser);
        } catch (error) {
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setIsLoading(false);
    };

    loadUserData();

    // Listen for storage changes
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'user') {
        loadUserData();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const isAdmin = () => {
    return user?.role === 'admin' || user?.role === 'Quản trị viên';
  };

  const hasRole = (role: string) => {
    return user?.role === role;
  };

  const canAccess = (requiredRole: string) => {
    if (requiredRole === 'admin') {
      return isAdmin();
    }
    return hasRole(requiredRole);
  };

  return {
    user,
    isAdmin: Boolean(user && (user.role === 'admin' || user.role === 'Quản trị viên')),
    hasRole,
    canAccess,
    isLoading,
  };
}
