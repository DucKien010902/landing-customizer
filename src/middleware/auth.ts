import { api } from '../lib/api';

// Auto-initialize API client with token when app starts
export const initializeAuth = () => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('authToken');
    if (token) {
      api.setToken(token);
      console.log('Auth middleware: Token initialized');
    } else {
      console.log('Auth middleware: No token found');
    }
  }
};

// Call this in your app's root component or _app.tsx
export const setupAuthMiddleware = () => {
  // Initialize on app start
  initializeAuth();

  // Re-initialize when localStorage changes (for multi-tab sync)
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', (e) => {
      if (e.key === 'authToken') {
        if (e.newValue) {
          api.setToken(e.newValue);
          console.log('Auth middleware: Token updated from storage event');
        } else {
          api.clearToken();
          console.log('Auth middleware: Token cleared from storage event');
        }
      }
    });
  }
};
