'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRole } from '@/hooks/useRole';
import { useRouter } from 'next/navigation';

export default function DebugLogin() {
  const [email, setEmail] = useState('hiepnguyenxuan151@gmail.com');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [debugInfo, setDebugInfo] = useState<any>(null);
  
  const { isLoggedIn, user, login: authLogin, token } = useAuth();
  const { isAdmin } = useRole();
  const router = useRouter();

  const handleLogin = async () => {
    setIsLoading(true);
    setDebugInfo(null);
    
    try {
      console.log('🔄 Starting login process...');
      const result = await authLogin(email, password);
      
      console.log('📋 Login result:', result);
      setDebugInfo({
        loginResult: result,
        authState: { isLoggedIn, user, token, isAdmin },
        localStorage: {
          token: localStorage.getItem('authToken'),
          user: localStorage.getItem('user'),
          isLoggedIn: localStorage.getItem('isLoggedIn')
        }
      });
      
      if (result.success) {
        console.log('✅ Login successful, checking redirect...');
        
        // Get user role from result or localStorage
        let userRole = 'user';
        if (result.data?.user?.role) {
          userRole = result.data.user.role;
        } else {
          const userData = localStorage.getItem('user');
          if (userData) {
            try {
              const user = JSON.parse(userData);
              userRole = user.role || 'user';
            } catch (e) {
              console.error('Error parsing user data:', e);
            }
          }
        }
        
        const redirectPath = userRole === 'admin' ? '/admin/templates' : '/home';
        console.log('🎯 Redirecting to:', redirectPath, 'User role:', userRole);
        
        setTimeout(() => {
          router.push(redirectPath);
        }, 2000); // Longer delay for debugging
      }
    } catch (error) {
      console.error('❌ Login error:', error);
      setDebugInfo({ error: error });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Debug Login Flow</h1>
        
        {/* Current Auth State */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Current Auth State</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <strong>Is Logged In:</strong> {isLoggedIn ? '✅ Yes' : '❌ No'}
            </div>
            <div>
              <strong>Is Admin:</strong> {isAdmin ? '✅ Yes' : '❌ No'}
            </div>
            <div>
              <strong>User:</strong> {user ? JSON.stringify(user, null, 2) : 'None'}
            </div>
            <div>
              <strong>Token:</strong> {token ? `${token.substring(0, 20)}...` : 'None'}
            </div>
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Login Test</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              onClick={handleLogin}
              disabled={isLoading}
              className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {isLoading ? 'Logging in...' : 'Test Login'}
            </button>
          </div>
        </div>

        {/* Debug Info */}
        {debugInfo && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4">Debug Information</h2>
            <pre className="bg-gray-100 p-4 rounded-lg text-xs overflow-auto">
              {JSON.stringify(debugInfo, null, 2)}
            </pre>
          </div>
        )}

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-2">
            <button
              onClick={() => router.push('/home')}
              className="block w-full py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              Go to Home
            </button>
            <button
              onClick={() => router.push('/admin/templates')}
              className="block w-full py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
            >
              Go to Admin Templates
            </button>
            <button
              onClick={() => router.push('/test-auth')}
              className="block w-full py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
            >
              Go to Auth Test Page
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
