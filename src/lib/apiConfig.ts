// API Configuration - Centralized URL management
export const API_CONFIG = {
  // Base URL
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:2025/api',
  
  // Authentication endpoints
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
    CHANGE_PASSWORD: '/auth/change-password',
    UPDATE_PROFILE: '/auth/profile',
    REFRESH_TOKEN: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email',
  },

  // Landing Page endpoints
  LANDING_PAGES: {
    BASE: '/landing-pages',
    BY_ID: (id: string) => `/landing-pages/${id}`,
    FROM_TEMPLATE: '/landing-pages/from-template',
    PREVIEW: '/landing-pages/preview',
    PUBLISH: (id: string) => `/landing-pages/${id}/publish`,
    ANALYTICS: (id: string) => `/landing-pages/${id}/analytics`,
    ANALYTICS_WITH_DATE: (id: string, from: string, to: string) => 
      `/landing-pages/${id}/analytics?from=${from}&to=${to}`,
  },

  // Template endpoints
  TEMPLATES: {
    BASE: '/templates',
    BY_ID: (id: string) => `/templates/${id}`,
    SECTION_TEMPLATES: '/section-templates',
    SECTION_TEMPLATE_BY_ID: (id: string) => `/section-templates/${id}`,
  },

  // Upload endpoints
  UPLOAD: {
    IMAGE: '/upload/image',
    FILE: '/upload/file',
    UPLOAD_FILE: '/upload/uploadfile',
  },

  // Admin endpoints
  ADMIN: {
    USERS: '/admin/users',
    ANALYTICS: '/admin/analytics',
    SETTINGS: '/admin/settings',
  },

  // Utility function to build URL with query parameters
  buildUrl: (endpoint: string, params?: Record<string, string | number>) => {
    if (!params) return endpoint;
    
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      searchParams.append(key, String(value));
    });
    
    return `${endpoint}?${searchParams.toString()}`;
  },

  // Get full URL (base + endpoint)
  getFullUrl: (endpoint: string) => {
    return `${API_CONFIG.BASE_URL}${endpoint}`;
  },
};

// Export individual endpoint groups for easier imports
export const { AUTH, LANDING_PAGES, TEMPLATES, UPLOAD, ADMIN } = API_CONFIG;
