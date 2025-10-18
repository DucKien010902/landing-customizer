'use client';

import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { authUtils } from '../utils/auth';

export default function AuthExample() {
  const { isAuthenticated, user, token, loading, login, logout } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setMessage('');

    try {
      const result = await login(email, password);
      
      if (result.success) {
        setMessage('Đăng nhập thành công!');
        setEmail('');
        setPassword('');
      } else {
        setMessage(`Đăng nhập thất bại: ${result.error}`);
      }
    } catch (error) {
      setMessage(`Lỗi: ${error}`);
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setMessage('Đã đăng xuất');
  };

  const testApiCall = async () => {
    try {
      const { landingAPI } = await import('../lib/api');
      const response = await landingAPI.getSectionTemplates(1, 5);
      console.log('API Test Response:', response);
      setMessage(`API Test: ${response.success ? 'Thành công' : 'Thất bại'}`);
    } catch (error) {
      console.error('API Test Error:', error);
      setMessage(`API Test Error: ${error}`);
    }
  };

  if (loading) {
    return (
      <div className="p-8 max-w-md mx-auto">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Đang kiểm tra authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">Auth Example</h1>

      {/* Auth Status */}
      <div className="mb-6 p-4 bg-gray-100 rounded-lg">
        <h2 className="font-semibold mb-2">Auth Status:</h2>
        <p><strong>Authenticated:</strong> {isAuthenticated ? 'Yes' : 'No'}</p>
        <p><strong>Token:</strong> {token ? `${token.substring(0, 20)}...` : 'None'}</p>
        {user && (
          <div className="mt-2">
            <p><strong>User:</strong> {user.name} ({user.email})</p>
            <p><strong>Role:</strong> {user.role}</p>
          </div>
        )}
      </div>

      {/* Message */}
      {message && (
        <div className="mb-4 p-3 bg-blue-100 border border-blue-300 rounded">
          {message}
        </div>
      )}

      {!isAuthenticated ? (
        /* Login Form */
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loginLoading}
            className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {loginLoading ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </button>
        </form>
      ) : (
        /* Authenticated Actions */
        <div className="space-y-4">
          <button
            onClick={testApiCall}
            className="w-full py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            Test API Call (với token)
          </button>
          
          <button
            onClick={handleLogout}
            className="w-full py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
          >
            Đăng xuất
          </button>
        </div>
      )}

      {/* Debug Info */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg text-xs">
        <h3 className="font-semibold mb-2">Debug Info:</h3>
        <p><strong>localStorage token:</strong> {authUtils.getAuthToken()?.substring(0, 20)}...</p>
        <p><strong>API client token:</strong> {authUtils.getAuthToken() ? 'Set' : 'Not set'}</p>
      </div>
    </div>
  );
}
