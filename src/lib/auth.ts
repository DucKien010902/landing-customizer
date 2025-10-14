import { api } from './api';

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  const authToken = localStorage.getItem('authToken');
  
  return !!(isLoggedIn && authToken);
};

// Get current user from localStorage
export const getCurrentUser = () => {
  if (typeof window === 'undefined') return null;
  
  try {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  } catch (error) {
    console.error('Error parsing user data:', error);
    return null;
  }
};

// Get auth token
export const getAuthToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('authToken');
};

// Clear authentication data
export const clearAuth = () => {
  if (typeof window === 'undefined') return;
  
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('authToken');
  localStorage.removeItem('user');
  
  // Clear token from API client
  api.clearToken();
};

// Initialize auth on app start
export const initAuth = () => {
  if (typeof window === 'undefined') return;
  
  const token = getAuthToken();
  if (token) {
    // Set token in API client if exists
    api.setToken(token);
  }
};

// Logout function
export const logout = async () => {
  try {
    // Call logout API if authenticated
    if (isAuthenticated()) {
      await api.post('/logout');
    }
  } catch (error) {
    console.error('Logout API error:', error);
  } finally {
    // Always clear local auth data
    clearAuth();
  }
};
