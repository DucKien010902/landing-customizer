// Global test utilities for browser console
import { setAdminUser, setRegularUser, clearAuth, getCurrentUser } from './testAdmin';

// Expose functions to global window object for testing
if (typeof window !== 'undefined') {
  (window as any).setAdminUser = setAdminUser;
  (window as any).setRegularUser = setRegularUser;
  (window as any).clearAuth = clearAuth;
  (window as any).getCurrentUser = getCurrentUser;
  
  // Add helper info
  (window as any).authHelp = () => {
    console.log(`
🔧 Auth Test Utilities:
- setAdminUser()     : Set admin user and reload
- setRegularUser()   : Set regular user and reload  
- clearAuth()        : Clear all auth data and reload
- getCurrentUser()   : Show current user info

📋 Usage:
1. Open browser console
2. Call any function above
3. Page will reload with new auth state

🎯 Test Scenarios:
- Admin access: setAdminUser() then visit /admin/templates
- User access: setRegularUser() then try to visit /admin (should redirect to /home)
- No auth: clearAuth() then visit any protected route (should redirect to /login)
    `);
  };
  
  console.log('🔧 Auth test utilities loaded. Type authHelp() for instructions.');
}
