// This file is deprecated - all APIs have been moved to src/lib/api.ts
// Please import from '@/lib/api' instead

// Re-export types from api.ts for backward compatibility
export type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  UserProfile,
  LandingPageData,
  LandingPageTemplate,
} from '@/lib/api';

// Re-export API functions
export {
  authAPI,
  landingAPI,
} from '@/lib/api';
