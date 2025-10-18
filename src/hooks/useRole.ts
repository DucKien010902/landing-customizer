'use client';

import { useState, useEffect } from 'react';

interface User {
  id?: string;
  name: string;
  email: string;
  role: string;
}

export function useRole() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData && userData !== 'undefined' && userData !== 'null') {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing user data:', error);
        // Set default admin user if parsing fails
        setUser({
          name: 'Nguyễn Văn Admin',
          email: 'admin@namsonland.com',
          role: 'admin'
        });
      }
    } else {
      // Set default admin user if no data
      setUser({
        name: 'Nguyễn Văn Admin',
        email: 'admin@namsonland.com',
        role: 'admin'
      });
    }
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
    isAdmin: isAdmin(),
    hasRole,
    canAccess,
  };
}
