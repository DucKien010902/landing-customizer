'use client';

import { useAuth } from '@/hooks/useAuth';
import { useRole } from '@/hooks/useRole';

export default function TestAuth() {
  const { isLoggedIn, user, isAuthenticated, token, loading } = useAuth();
  const { isAdmin, hasRole, canAccess } = useRole();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C9A860]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Auth System Test</h1>
        
        {/* Auth Status */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Authentication Status</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-medium">Is Logged In:</span>
                <span className={`px-2 py-1 rounded text-sm ${isLoggedIn ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {isLoggedIn ? 'Yes' : 'No'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Is Authenticated:</span>
                <span className={`px-2 py-1 rounded text-sm ${isAuthenticated ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {isAuthenticated ? 'Yes' : 'No'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Is Admin:</span>
                <span className={`px-2 py-1 rounded text-sm ${isAdmin ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                  {isAdmin ? 'Yes' : 'No'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Loading:</span>
                <span className={`px-2 py-1 rounded text-sm ${loading ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`}>
                  {loading ? 'Yes' : 'No'}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-medium">Has Admin Role:</span>
                <span className={`px-2 py-1 rounded text-sm ${hasRole('admin') ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                  {hasRole('admin') ? 'Yes' : 'No'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Can Access Admin:</span>
                <span className={`px-2 py-1 rounded text-sm ${canAccess('/admin') ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                  {canAccess('/admin') ? 'Yes' : 'No'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Token Present:</span>
                <span className={`px-2 py-1 rounded text-sm ${token ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {token ? 'Yes' : 'No'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* User Info */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">User Information</h2>
          {user ? (
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-medium">ID:</span>
                <span className="text-gray-600">{user.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Name:</span>
                <span className="text-gray-600">{user.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Email:</span>
                <span className="text-gray-600">{user.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Role:</span>
                <span className={`px-2 py-1 rounded text-sm ${user.role === 'admin' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                  {user.role}
                </span>
              </div>
            </div>
          ) : (
            <p className="text-gray-500">No user data available</p>
          )}
        </div>

        {/* Token Info */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Token Information</h2>
          {token ? (
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-medium">Token:</span>
                <span className="text-gray-600 font-mono text-sm break-all">{token}</span>
              </div>
            </div>
          ) : (
            <p className="text-gray-500">No token available</p>
          )}
        </div>

        {/* Test Actions */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4">Test Actions</h2>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Console Commands</h3>
              <p className="text-sm text-blue-800 mb-2">Open browser console and try these commands:</p>
              <div className="space-y-1 text-sm font-mono text-blue-700">
                <div>• <code>setAdminUser()</code> - Set admin user and reload</div>
                <div>• <code>setRegularUser()</code> - Set regular user and reload</div>
                <div>• <code>clearAuth()</code> - Clear auth and reload</div>
                <div>• <code>getCurrentUser()</code> - Show current user</div>
                <div>• <code>authHelp()</code> - Show help</div>
              </div>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">Test Scenarios</h3>
              <div className="space-y-2 text-sm text-green-800">
                <div>1. <strong>Admin Access:</strong> Run <code>setAdminUser()</code> then visit <code>/admin/templates</code></div>
                <div>2. <strong>User Access:</strong> Run <code>setRegularUser()</code> then try to visit <code>/admin/templates</code> (should redirect to <code>/home</code>)</div>
                <div>3. <strong>No Auth:</strong> Run <code>clearAuth()</code> then visit any protected route (should redirect to <code>/login</code>)</div>
              </div>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg">
              <h3 className="font-semibold text-yellow-900 mb-2">Route Protection</h3>
              <div className="space-y-2 text-sm text-yellow-800">
                <div>• <strong>Public Routes:</strong> <code>/</code>, <code>/login</code>, <code>/about</code>, <code>/contact</code></div>
                <div>• <strong>User Routes:</strong> <code>/home</code>, <code>/templates</code>, <code>/custom</code></div>
                <div>• <strong>Admin Routes:</strong> <code>/admin/*</code></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
