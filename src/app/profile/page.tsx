'use client';

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { User, Mail, Phone, Shield, Calendar, CheckCircle, XCircle, Edit2, Save, X } from 'lucide-react';

interface UserProfile {
  id: string;
  username: string;
  email: string;
  phoneNumber: string;
  role: string;
  isActive: boolean;
  canAccessCustomize: boolean;
  lastLogin: string;
}

const ProfilePage = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<UserProfile>>({});
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);

    if (loggedIn) {
      // Lấy thông tin user từ localStorage
      const userData = localStorage.getItem('user');
      if (userData && userData !== 'undefined' && userData !== 'null') {
        try {
          const parsedUser = JSON.parse(userData);
          setUser(parsedUser);
          setEditForm(parsedUser);
        } catch (error) {
          console.error('Error parsing user data:', error);
          // Mock data for demo
          const mockUser: UserProfile = {
            id: "68e32751020b9f4e69ad1aeb",
            username: "admin2025",
            email: "hiepnguyenxuan151@gmail.com",
            phoneNumber: "+84962523878",
            role: "admin",
            isActive: true,
            canAccessCustomize: true,
            lastLogin: "2025-10-06T06:34:28.982Z"
          };
          setUser(mockUser);
          setEditForm(mockUser);
        }
      } else {
        // Mock data for demo
        const mockUser: UserProfile = {
          id: "68e32751020b9f4e69ad1aeb",
          username: "admin2025",
          email: "hiepnguyenxuan151@gmail.com",
          phoneNumber: "+84962523878",
          role: "admin",
          isActive: true,
          canAccessCustomize: true,
          lastLogin: "2025-10-06T06:34:28.982Z"
        };
        setUser(mockUser);
        setEditForm(mockUser);
      }
    }
  }, []);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (user && editForm) {
      const updatedUser = { ...user, ...editForm };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditForm(user || {});
    setIsEditing(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getRoleDisplay = (role: string) => {
    const roleMap: { [key: string]: string } = {
      'admin': 'Quản trị viên',
      'director': 'Giám đốc', 
      'sale': 'Nhân viên kinh doanh',
      'leader': 'Trưởng nhóm',
      'vip': 'Người dùng thân thiết'
    };
    return roleMap[role] || role;
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C9A860]"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <AdminLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C9A860] mx-auto mb-4"></div>
            <p className="text-gray-600">Đang tải thông tin...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-[#1A3F47]">Thông tin cá nhân</h1>
                <p className="text-gray-600 mt-2">Quản lý thông tin tài khoản của bạn</p>
              </div>
              <div className="flex space-x-3">
                {!isEditing ? (
                  <button
                    onClick={handleEdit}
                    className="flex items-center px-4 py-2 bg-gradient-to-r from-[#C9A860] to-[#E5D4A6] text-white rounded-lg hover:shadow-lg transition-all duration-200"
                  >
                    <Edit2 className="w-4 h-4 mr-2" />
                    Chỉnh sửa
                  </button>
                ) : (
                  <div className="flex space-x-2">
                    <button
                      onClick={handleSave}
                      className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Lưu
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex items-center px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Hủy
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Profile Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
            {/* Avatar Section */}
            <div className="bg-gradient-to-r from-[#1B4B52] to-[#1A4A52] px-8 py-12 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-[#C9A860] to-[#E5D4A6] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-3xl font-bold text-[#1A3F47]">
                  {user.username?.charAt(0).toUpperCase() || 'A'}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">{user.username}</h2>
              <div className="flex items-center justify-center space-x-2">
                <span className="px-3 py-1 bg-[#C9A860] text-white text-sm rounded-full font-medium">
                  {getRoleDisplay(user.role)}
                </span>
                {user.isActive ? (
                  <span className="px-3 py-1 bg-green-500 text-white text-sm rounded-full font-medium flex items-center">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Hoạt động
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-red-500 text-white text-sm rounded-full font-medium flex items-center">
                    <XCircle className="w-3 h-3 mr-1" />
                    Không hoạt động
                  </span>
                )}
              </div>
            </div>

            {/* Information Section */}
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Info */}
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-[#1A3F47] border-b border-gray-200 pb-2">
                    Thông tin cơ bản
                  </h3>
                  
                  {/* Username */}
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <label className="text-sm font-medium text-gray-500">Tên đăng nhập</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editForm.username || ''}
                          onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                          className="block w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-[#C9A860] focus:border-[#C9A860]"
                        />
                      ) : (
                        <p className="text-[#1A3F47] font-medium">{user.username}</p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <label className="text-sm font-medium text-gray-500">Email</label>
                      {isEditing ? (
                        <input
                          type="email"
                          value={editForm.email || ''}
                          onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                          className="block w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-[#C9A860] focus:border-[#C9A860]"
                        />
                      ) : (
                        <p className="text-[#1A3F47] font-medium">{user.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Phone className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <label className="text-sm font-medium text-gray-500">Số điện thoại</label>
                      {isEditing ? (
                        <input
                          type="tel"
                          value={editForm.phoneNumber || ''}
                          onChange={(e) => setEditForm({ ...editForm, phoneNumber: e.target.value })}
                          className="block w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-[#C9A860] focus:border-[#C9A860]"
                        />
                      ) : (
                        <p className="text-[#1A3F47] font-medium">{user.phoneNumber}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* System Info */}
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-[#1A3F47] border-b border-gray-200 pb-2">
                    Thông tin hệ thống
                  </h3>

                  {/* Role */}
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Shield className="w-5 h-5 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <label className="text-sm font-medium text-gray-500">Vai trò</label>
                      <p className="text-[#1A3F47] font-medium">{getRoleDisplay(user.role)}</p>
                    </div>
                  </div>

                  {/* Last Login */}
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div className="flex-1">
                      <label className="text-sm font-medium text-gray-500">Đăng nhập lần cuối</label>
                      <p className="text-[#1A3F47] font-medium">{formatDate(user.lastLogin)}</p>
                    </div>
                  </div>

                  {/* User ID */}
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <span className="text-gray-600 font-bold text-sm">ID</span>
                    </div>
                    <div className="flex-1">
                      <label className="text-sm font-medium text-gray-500">ID người dùng</label>
                      <p className="text-[#1A3F47] font-medium font-mono text-sm">{user.id}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Permissions */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-[#1A3F47] mb-4">Quyền truy cập</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">Truy cập tùy chỉnh</span>
                    {user.canAccessCustomize ? (
                      <span className="flex items-center text-green-600 font-medium">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Có quyền
                      </span>
                    ) : (
                      <span className="flex items-center text-red-600 font-medium">
                        <XCircle className="w-4 h-4 mr-1" />
                        Không có quyền
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">Trạng thái tài khoản</span>
                    {user.isActive ? (
                      <span className="flex items-center text-green-600 font-medium">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Hoạt động
                      </span>
                    ) : (
                      <span className="flex items-center text-red-600 font-medium">
                        <XCircle className="w-4 h-4 mr-1" />
                        Bị khóa
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ProfilePage;
