// Utility functions to test admin role
export const setAdminUser = () => {
  if (typeof window !== 'undefined') {
    const adminUser = {
      id: 'admin-001',
      username: 'testadmin',
      email: 'testadmin@example.com',
      phoneNumber: '0123456789',
      role: 'admin',
      isActive: true,
      canAccessCustomize: true,
      lastLogin: new Date().toISOString()
    };
    
    const mockToken = 'mock-admin-token-' + Date.now();
    
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('authToken', mockToken);
    localStorage.setItem('user', JSON.stringify(adminUser));
    
    console.log('✅ Admin user set successfully');
    console.log('User:', adminUser);
    console.log('Token:', mockToken);
    window.location.reload();
  }
};

export const setRegularUser = () => {
  if (typeof window !== 'undefined') {
    const regularUser = {
      id: 'user-001',
      username: 'testuser',
      email: 'testuser@example.com',
      phoneNumber: '0987654321',
      role: 'user',
      isActive: true,
      canAccessCustomize: false,
      lastLogin: new Date().toISOString()
    };
    
    const mockToken = 'mock-user-token-' + Date.now();
    
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('authToken', mockToken);
    localStorage.setItem('user', JSON.stringify(regularUser));
    
    console.log('✅ Regular user set successfully');
    console.log('User:', regularUser);
    console.log('Token:', mockToken);
    window.location.reload();
  }
};

export const clearAuth = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    
    console.log('✅ Auth cleared successfully');
    window.location.reload();
  }
};

export const getCurrentUser = () => {
  if (typeof window !== 'undefined') {
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const user = JSON.parse(userData);
        console.log('Current user:', user);
        return user;
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    } else {
      console.log('No user data found');
    }
  }
};

// Add to window object for easy access in browser console
if (typeof window !== 'undefined') {
  (window as any).setAdminUser = setAdminUser;
  (window as any).setRegularUser = setRegularUser;
  (window as any).getCurrentUser = getCurrentUser;
  
  console.log('🔧 Test functions available:');
  console.log('- setAdminUser() - Set admin role');
  console.log('- setRegularUser() - Set regular user role');
  console.log('- getCurrentUser() - Show current user info');
}
