import { api } from '../lib/api';

// Auth utilities
export const authUtils = {
  // Set token after login
  setAuthToken: (token: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('authToken', token);
      api.setToken(token);
    }
  },

  // Clear token on logout
  clearAuthToken: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
      api.clearToken();
    }
  },

  // Get current token
  getAuthToken: (): string | null => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('authToken');
    }
    return null;
  },

  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    return !!authUtils.getAuthToken();
  },

  // Initialize API client with stored token
  initializeAuth: () => {
    const token = authUtils.getAuthToken();
    if (token) {
      api.setToken(token);
    }
  },

  // Login helper
  login: async (phoneNumber: string, password: string) => {
    try {
      const { authAPI } = await import('../lib/api');
      const response = await authAPI.login({ phoneNumber, password });
      
      console.log('Auth login response:', response);
      
      if (response.success) {
        // Handle different response structures - API trả về có thể có nested data
        let token, user;
        
        // Case 1: response.data is the auth data directly
        if (response.data && response.data.token) {
          token = response.data.token;
          user = response.data.user;
        }
        // Case 2: response.data.data contains the auth data (nested structure)
        else if (response.data && (response.data as any).data) {
          const nestedData = (response.data as any).data;
          token = nestedData.token;
          user = nestedData.user;
        }
        // Case 3: response itself contains token and user (flat structure)
        else if ((response as any).token) {
          token = (response as any).token;
          user = (response as any).user;
        }
        
        if (token) {
          authUtils.setAuthToken(token);
          
          // Store user data in localStorage
          if (user && typeof window !== 'undefined') {
            localStorage.setItem('user', JSON.stringify(user));
            localStorage.setItem('isLoggedIn', 'true');
          }
          
          return { success: true, data: { token, user } };
        }
      }
      
      return { success: false, error: response.error || 'Login failed' };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
  },

  // Logout helper
  logout: async () => {
    try {
      const { authAPI } = await import('../lib/api');
      await authAPI.logout();
    } catch (error) {
      console.error('Logout API error:', error);
    } finally {
      authUtils.clearAuthToken();
    }
  }
};

// Auto-initialize on import
if (typeof window !== 'undefined') {
  authUtils.initializeAuth();
}
