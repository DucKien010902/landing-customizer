// Test script để kiểm tra quyền truy cập sections
export const testSectionAccess = () => {
  console.log('🧪 Testing Section Access Control');
  console.log('================================');
  
  // Test 1: Clear all data và reload
  console.log('\n📝 Test 1: No user data (should be regular user)');
  localStorage.clear();
  console.log('- Cleared localStorage');
  console.log('- Expected: NO "Sections" menu, NO access to /sections');
  console.log('- Action: Reload page to see effect');
  
  // Test 2: Set regular user
  setTimeout(() => {
    console.log('\n📝 Test 2: Setting regular user...');
    const regularUser = {
      id: 'user-001',
      name: 'Test Regular User',
      phoneNumber: '0987654321',
      email: 'testuser@example.com',
      role: 'user'
    };
    
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('authToken', 'mock-user-token');
    localStorage.setItem('user', JSON.stringify(regularUser));
    
    console.log('✅ Regular user set:', regularUser);
    console.log('- Expected: NO "Sections" menu, NO access to /sections');
    console.log('- Try accessing /sections directly - should redirect to /home');
    
    // Test 3: Set admin user
    setTimeout(() => {
      console.log('\n📝 Test 3: Setting admin user...');
      const adminUser = {
        id: 'admin-001',
        name: 'Test Admin User',
        phoneNumber: '0123456789',
        email: 'testadmin@example.com',
        role: 'admin'
      };
      
      localStorage.setItem('user', JSON.stringify(adminUser));
      
      console.log('✅ Admin user set:', adminUser);
      console.log('- Expected: "Sections" menu appears with "Admin" badge');
      console.log('- Can access /sections successfully');
      console.log('- Sidebar should be red color for admin');
      
      console.log('\n🎯 Test Summary:');
      console.log('- User role: NO sections menu, NO /sections access');
      console.log('- Admin role: HAS sections menu, CAN access /sections');
      console.log('- Visual indicators: Red sidebar, ADMIN badges for admin');
      
    }, 2000);
  }, 2000);
};

// Auto-run test
if (typeof window !== 'undefined') {
  (window as any).testSectionAccess = testSectionAccess;
  console.log('🔧 Test function available: testSectionAccess()');
}
