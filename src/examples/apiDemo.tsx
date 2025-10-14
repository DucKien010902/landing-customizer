'use client';

import React, { useState } from 'react';
import { authAPI, landingAPI, LoginRequest, RegisterRequest } from '@/lib/api';

export default function ApiDemo() {
  const [loginForm, setLoginForm] = useState<LoginRequest>({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState<RegisterRequest>({ 
    email: '', 
    password: '', 
    name: '',
    confirmPassword: '' 
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Handle login
  const handleLogin = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      const response = await authAPI.login(loginForm);
      
      if (response.success && response.data) {
        setMessage(`Login successful! Welcome ${response.data.user.name}`);
        // Store token in API client
        // api.setToken(response.data.token);
      } else {
        setMessage(`Login failed: ${response.error}`);
      }
    } catch (error) {
      setMessage(`Error: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  // Handle register
  const handleRegister = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      const response = await authAPI.register(registerForm);
      
      if (response.success && response.data) {
        setMessage(`Registration successful! Welcome ${response.data.user.name}`);
      } else {
        setMessage(`Registration failed: ${response.error}`);
      }
    } catch (error) {
      setMessage(`Error: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  // Handle get profile
  const handleGetProfile = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      const response = await authAPI.getProfile();
      
      if (response.success && response.data) {
        setMessage(`Profile: ${response.data.name} (${response.data.email})`);
      } else {
        setMessage(`Get profile failed: ${response.error}`);
      }
    } catch (error) {
      setMessage(`Error: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  // Handle logout
  const handleLogout = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      const response = await authAPI.logout();
      
      if (response.success) {
        setMessage('Logout successful!');
        // Clear token from API client
        // api.clearToken();
      } else {
        setMessage(`Logout failed: ${response.error}`);
      }
    } catch (error) {
      setMessage(`Error: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  // Handle change password
  const handleChangePassword = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      const response = await authAPI.changePassword({
        currentPassword: 'oldpassword',
        newPassword: 'newpassword'
      });
      
      if (response.success) {
        setMessage('Password changed successfully!');
      } else {
        setMessage(`Change password failed: ${response.error}`);
      }
    } catch (error) {
      setMessage(`Error: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  // Handle get landing pages
  const handleGetLandingPages = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      const response = await landingAPI.getLandingPages();
      
      if (response.success && response.data) {
        setMessage(`Found ${response.data.length} landing pages`);
      } else {
        setMessage(`Get landing pages failed: ${response.error}`);
      }
    } catch (error) {
      setMessage(`Error: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold mb-6">🚀 API Demo</h1>

      {/* Status Message */}
      {message && (
        <div className={`p-4 rounded-lg ${message.includes('successful') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}

      {/* Login Section */}
      <section className="bg-white p-6 rounded-lg border">
        <h2 className="text-2xl font-semibold mb-4">🔐 Login API</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={loginForm.email}
              onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
              className="w-full p-2 border rounded-lg"
              placeholder="user@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={loginForm.password}
              onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              className="w-full p-2 border rounded-lg"
              placeholder="password"
            />
          </div>
          <button
            onClick={handleLogin}
            disabled={loading}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </div>
        <div className="mt-4 p-3 bg-gray-100 rounded text-sm">
          <strong>API Call:</strong> POST /login
        </div>
      </section>

      {/* Register Section */}
      <section className="bg-white p-6 rounded-lg border">
        <h2 className="text-2xl font-semibold mb-4">📝 Register API</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              value={registerForm.name}
              onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
              className="w-full p-2 border rounded-lg"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={registerForm.email}
              onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
              className="w-full p-2 border rounded-lg"
              placeholder="user@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={registerForm.password}
              onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
              className="w-full p-2 border rounded-lg"
              placeholder="password"
            />
          </div>
          <button
            onClick={handleRegister}
            disabled={loading}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50"
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </div>
        <div className="mt-4 p-3 bg-gray-100 rounded text-sm">
          <strong>API Call:</strong> POST /register
        </div>
      </section>

      {/* Profile Section */}
      <section className="bg-white p-6 rounded-lg border">
        <h2 className="text-2xl font-semibold mb-4">👤 Profile & Auth APIs</h2>
        <div className="space-x-4 space-y-2">
          <button
            onClick={handleGetProfile}
            disabled={loading}
            className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:opacity-50"
          >
            {loading ? 'Loading...' : 'Get Profile'}
          </button>
          
          <button
            onClick={handleLogout}
            disabled={loading}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50"
          >
            {loading ? 'Logging out...' : 'Logout'}
          </button>
          
          <button
            onClick={handleChangePassword}
            disabled={loading}
            className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 disabled:opacity-50"
          >
            {loading ? 'Changing...' : 'Change Password'}
          </button>
        </div>
        <div className="mt-4 p-3 bg-gray-100 rounded text-sm space-y-1">
          <div><strong>API Calls:</strong></div>
          <div>• GET /me (requires Authorization header)</div>
          <div>• POST /logout (requires Authorization header)</div>
          <div>• PUT /change-password (requires Authorization header)</div>
          <div>• PUT /profile (requires Authorization header)</div>
        </div>
      </section>

      {/* Landing Pages Section */}
      <section className="bg-white p-6 rounded-lg border">
        <h2 className="text-2xl font-semibold mb-4">🏠 Landing Pages API</h2>
        <button
          onClick={handleGetLandingPages}
          disabled={loading}
          className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:opacity-50"
        >
          {loading ? 'Loading...' : 'Get Landing Pages'}
        </button>
        <div className="mt-4 p-3 bg-gray-100 rounded text-sm">
          <strong>API Call:</strong> GET /landing-pages
        </div>
      </section>

      {/* API Configuration */}
      <section className="bg-gray-50 p-6 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">⚙️ API Configuration</h2>
        <div className="space-y-2 text-sm">
          <div><strong>Base URL:</strong> {process.env.NEXT_PUBLIC_API_URL || 'Not configured'}</div>
          <div><strong>Environment:</strong> {process.env.NODE_ENV}</div>
          <div><strong>Port:</strong> {process.env.PORT || '3000'}</div>
        </div>
      </section>
    </div>
  );
}
