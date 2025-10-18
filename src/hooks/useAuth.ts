import { useState, useEffect } from 'react';
import { authUtils } from '../utils/auth';

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  loading: boolean;
}

export const useAuth = () => {

  // Function to check authentication status
  const checkAuthStatus = (): { isAuthenticated: boolean; user: User | null } | null => {
    if (typeof window === 'undefined') return null;

    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('user');

    if (!token || !userData) return null;

    try {
      const user = JSON.parse(userData) as User;
      return { isAuthenticated: true, user };
    } catch {
      return null;
    }
  };
  const [authState, setAuthState] = useState<AuthState>(() => {
    if (typeof window === 'undefined') {
      return {
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false
      };
    }

    const authStatus = checkAuthStatus();
    return {
      isAuthenticated: authStatus?.isAuthenticated || false,
      user: authStatus?.user || null,
      token: localStorage.getItem('authToken'),
      loading: false
    };
  });

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = authUtils.getAuthToken();

        if (token) {
          // Try to get user profile with the token
          const { authAPI } = await import('../lib/api');
          const response = await authAPI.getProfile();

          if (response.success && response.data) {
            setAuthState({
              isAuthenticated: true,
              user: response.data,
              token,
              loading: false
            });
          } else {
            // Token is invalid, clear it
            authUtils.clearAuthToken();
            setAuthState({
              isAuthenticated: false,
              user: null,
              token: null,
              loading: false
            });
          }
        } else {
          setAuthState({
            isAuthenticated: false,
            user: null,
            token: null,
            loading: false
          });
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        authUtils.clearAuthToken();
        setAuthState({
          isAuthenticated: false,
          user: null,
          token: null,
          loading: false
        });
      }
    };

    initAuth();
  }, []);

  // Login function
  const login = async (email: string, password: string) => {
    try {
      setAuthState(prev => ({ ...prev, loading: true }));

      const result = await authUtils.login(email, password);

      if (result.success && result.data) {
        setAuthState({
          isAuthenticated: true,
          user: result.data.user,
          token: result.data.token,
          loading: false
        });
        return { success: true, data: result.data };
      } else {
        setAuthState(prev => ({ ...prev, loading: false }));
        return { success: false, error: result.error };
      }
    } catch (error) {
      setAuthState(prev => ({ ...prev, loading: false }));
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Login failed'
      };
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await authUtils.logout();
    } finally {
      setAuthState({
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false
      });
    }
  };

  // Refresh user profile
  const refreshProfile = async () => {
    if (!authState.isAuthenticated) return;

    try {
      const { authAPI } = await import('../lib/api');
      const response = await authAPI.getProfile();

      if (response.success && response.data) {
        setAuthState(prev => ({
          ...prev,
          user: response.data as User
        }));
      }
    } catch (error) {
      console.error('Profile refresh error:', error);
    }
  };

  return {
    ...authState,
    isLoggedIn: authState.isAuthenticated,
    login,
    logout,
    refreshProfile,
    isAdmin: authState.user?.role === 'admin',
    checkAuthStatus
  };
};
