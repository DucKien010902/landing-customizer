
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

class ApiClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string = API_BASE_URL || '') {
    this.baseURL = baseURL;
    // Try to get token from localStorage if available
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('authToken');
    }
  }

  // Set authentication token
  setToken(token: string) {
    this.token = token;
    if (typeof window !== 'undefined') {
      localStorage.setItem('authToken', token);
    }
  }

  // Clear authentication token
  clearToken() {
    this.token = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
    }
  }

  // Get current token
  getToken(): string | null {
    return this.token;
  }

  async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${this.baseURL}${endpoint}`;
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...options.headers as Record<string, string>,
      };

      // Add Authorization header if token exists
      if (this.token) {
        headers['Authorization'] = `Bearer ${this.token}`;
      }

      const config: RequestInit = {
        headers,
        ...options,
      };

      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: data.message || `HTTP error! status: ${response.status}`,
        };
      }

      return {
        success: true,
        data,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }

  // GET request
  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  // POST request
  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  // PUT request
  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  // DELETE request
  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  // PATCH request
  async patch<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    });
  }
}

// Create and export a default instance
export const api = new ApiClient();

// Export the class for custom instances
export { ApiClient };

// ============================================
// AUTHENTICATION APIs
// ============================================

export interface LoginRequest {
  phoneNumber: string;
  password: string;
}

export interface RegisterRequest {
  phoneNumber: string;
  email: string;
  password: string;
  name: string;
  confirmPassword?: string;
}

export interface AuthResponse {
  user: {
    id: string;
    phoneNumber: string;
    email: string;
    name: string;
    avatar?: string;
    role: string;
  };
  token: string;
  refreshToken?: string;
}

export interface UserProfile {
  id: string;
  phoneNumber: string;
  email: string;
  name: string;
  avatar?: string;
  role: string;
  createdAt: string;
  updatedAt: string;
  preferences?: {
    theme: string;
    language: string;
    notifications: boolean;
  };
}

// Authentication API functions
export const authAPI = {
  // Register new user - POST /register
  register: (userData: RegisterRequest): Promise<ApiResponse<AuthResponse>> => {
    const { confirmPassword, ...registerData } = userData;
    return api.post<AuthResponse>('/auth/register', registerData);
  },

  // Login user - POST /login
  login: (credentials: LoginRequest): Promise<ApiResponse<AuthResponse>> => {
    return api.post<AuthResponse>('/auth/login', credentials);
  },

  // Get current user profile - GET /me (requires auth)
  getProfile: (): Promise<ApiResponse<UserProfile>> => {
    return api.get<UserProfile>('/auth/me');
  },

  // Logout user - POST /logout (requires auth)
  logout: (): Promise<ApiResponse<void>> => {
    return api.post<void>('/auth/logout');
  },

  // Change password - PUT /change-password (requires auth)
  changePassword: (data: { currentPassword: string; newPassword: string }): Promise<ApiResponse<void>> => {
    return api.put<void>('/auth/change-password', data);
  },

  // Update user profile - PUT /profile (requires auth)
  updateProfile: (profileData: Partial<UserProfile>): Promise<ApiResponse<UserProfile>> => {
    return api.put<UserProfile>('/auth/profile', profileData);
  },

  // Additional auth APIs (if needed)
  // Refresh token
  refreshToken: (refreshToken: string): Promise<ApiResponse<{ token: string }>> => {
    return api.post<{ token: string }>('/auth/refresh', { refreshToken });
  },

  // Forgot password
  forgotPassword: (phoneNumber: string): Promise<ApiResponse<{ message: string }>> => {
    return api.post<{ message: string }>('/auth/forgot-password', { phoneNumber });
  },

  // Reset password
  resetPassword: (data: { token: string; newPassword: string }): Promise<ApiResponse<void>> => {
    return api.post<void>('/auth/reset-password', data);
  },

  // Verify email
  verifyEmail: (token: string): Promise<ApiResponse<void>> => {
    return api.post<void>('/auth/verify-email', { token });
  },
};

// ============================================
// SECTION TEMPLATE APIs
// ============================================

export interface SectionTemplate {
  _id?: string;
  name: string;
  type: string;
  code: string;
  previewImage: string;
  fields?: Array<{
    title: string;
    type: string;
    order: number;
    defaultValue?: any;
  }>;
  createdAt?: string;
  updatedAt?: string;
}

export interface SectionTemplatesResponse {
  data: SectionTemplate[];
  total: number;
  page: number;
  totalPages: number;
}

// ============================================
// LANDING PAGE APIs
// ============================================

export interface LandingPageData {
  id?: string;
  title: string;
  description: string;
  heroSection: {
    title: string;
    subtitle: string;
    backgroundImage?: string;
    ctaButton: {
      text: string;
      link: string;
    };
  };
  sections: Array<{
    id: string;
    type: 'text' | 'image' | 'cta' | 'features';
    content: any;
    order: number;
  }>;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
  };
  createdAt?: string;
  updatedAt?: string;
}

export interface LandingPageTemplate {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  category: string;
  data: Partial<LandingPageData>;
}

// Landing Page API functions
export const landingAPI = {
  // Get all landing pages
  getLandingPages: (): Promise<ApiResponse<LandingPageData[]>> => {
    return api.get<LandingPageData[]>('/landing-pages');
  },

  // Get a specific landing page by ID
  getLandingPage: (id: string): Promise<ApiResponse<LandingPageData>> => {
    return api.get<LandingPageData>(`/landing-pages/${id}`);
  },
  // Get a specific landing page by ID
  deleteLandingPage: (id: string): Promise<ApiResponse<LandingPageData>> => {
    return api.delete<LandingPageData>(`/landing-pages/${id}`);
  },

  // Create a new landing page
  createLandingPage: (data: Omit<LandingPageData, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<LandingPageData>> => {
    return api.post<LandingPageData>('/landing-pages', data);
  },

  // Create landing page with sections
  createLandingPageWithSections: (data: any): Promise<ApiResponse<any>> => {
    return api.post<any>('/landing-pages/with-sections', data);
  },

  // Update landing page with sections
  updateLandingPageWithSections: (id: string, data: any): Promise<ApiResponse<any>> => {
    return api.put<any>(`/landing-pages/with-sections/${id}`, data);
  },

  // Update landing page with sections
  detailLandingPageWithSections: (id: string): Promise<ApiResponse<any>> => {
    return api.get<any>(`/landing-pages/with-sections/${id}`);
  },

  // Update an existing landing page
  updateLandingPage: (id: string, data: Partial<LandingPageData>): Promise<ApiResponse<LandingPageData>> => {
    return api.put<LandingPageData>(`/landing-pages/${id}`, data);
  },

  // Get available templates
  getTemplates: (): Promise<ApiResponse<LandingPageTemplate[]>> => {
    return api.get<LandingPageTemplate[]>('/templates');
  },

  // Create landing page from template
  createFromTemplate: (templateId: string, customData?: Partial<LandingPageData>): Promise<ApiResponse<LandingPageData>> => {
    return api.post<LandingPageData>('/landing-pages/from-template', {
      templateId,
      customData,
    });
  },

  // Upload image for landing page
  uploadImage: (file: File): Promise<ApiResponse<{ url: string }>> => {
    const formData = new FormData();
    formData.append('file', file);

    return api.request<{ url: string }>('/upload/uploadfile', {
      method: 'POST',
      body: formData,
      headers: {
        // Don't set Content-Type for FormData, let browser set it
      },
    });
  },

  // Preview landing page
  previewLandingPage: (data: LandingPageData): Promise<ApiResponse<{ previewUrl: string }>> => {
    return api.post<{ previewUrl: string }>('/landing-pages/preview', data);
  },

  // Publish landing page
  publishLandingPage: (id: string): Promise<ApiResponse<{ publishedUrl: string }>> => {
    return api.post<{ publishedUrl: string }>(`/landing-pages/${id}/publish`);
  },

  // Get analytics for landing page
  getAnalytics: (id: string, dateRange?: { from: string; to: string }): Promise<ApiResponse<any>> => {
    const endpoint = dateRange
      ? `/landing-pages/${id}/analytics?from=${dateRange.from}&to=${dateRange.to}`
      : `/landing-pages/${id}/analytics`;

    return api.get<any>(endpoint);
  },

  // Section Templates API functions
  getSectionTemplates: (page: number = 1, limit: number = 10): Promise<ApiResponse<SectionTemplatesResponse>> => {
    return api.get<SectionTemplatesResponse>(`/section-templates?page=${page}&limit=${limit}`);
  },

  getSectionTemplate: (id: string): Promise<ApiResponse<SectionTemplate>> => {
    return api.get<SectionTemplate>(`/section-templates/${id}`);
  },
  getSectionTemplatesByType: (type: string): Promise<ApiResponse<SectionTemplate[]>> => {
    return api.get<SectionTemplate[]>(`/section-templates/type/${type}`);
  },

  getSectionTemplatesByCode: (code: string): Promise<ApiResponse<SectionTemplate[]>> => {
    return api.get<SectionTemplate[]>(`/section-templates/code/${code}`);
  },

  createSectionTemplate: (data: Omit<SectionTemplate, '_id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<SectionTemplate>> => {
    return api.post<SectionTemplate>('/section-templates', data);
  },

  updateSectionTemplate: (id: string, data: Partial<SectionTemplate>): Promise<ApiResponse<SectionTemplate>> => {
    return api.put<SectionTemplate>(`/section-templates/${id}`, data);
  },

  deleteSectionTemplate: (id: string): Promise<ApiResponse<void>> => {
    return api.delete<void>(`/section-templates/${id}`);
  },
};

// Utility functions for common API operations
export const apiUtils = {
  // Handle API response with loading state
  async handleApiCall<T>(
    apiCall: () => Promise<ApiResponse<T>>,
    onLoading?: (loading: boolean) => void,
    onError?: (error: string) => void
  ): Promise<T | null> {
    try {
      onLoading?.(true);
      const response = await apiCall();

      if (response.success && response.data) {
        return response.data;
      } else {
        const errorMessage = response.error || 'API call failed';
        onError?.(errorMessage);
        console.error('API Error:', errorMessage);
        return null;
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      onError?.(errorMessage);
      console.error('API Error:', errorMessage);
      return null;
    } finally {
      onLoading?.(false);
    }
  },

  // Format API URL with parameters
  formatUrl(endpoint: string, params?: Record<string, string | number>): string {
    if (!params) return endpoint;

    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      searchParams.append(key, String(value));
    });

    return `${endpoint}?${searchParams.toString()}`;
  },
};
