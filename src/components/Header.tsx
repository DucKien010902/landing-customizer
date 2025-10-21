'use client';

import Image from 'next/image';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface HeaderProps {
  onLogout?: () => void;
  children?: React.ReactNode;
}

interface User {
  id: string;
  username: string;
  email: string;
  phoneNumber: string;
  role: string;
  isActive: boolean;
  canAccessCustomize: boolean;
  lastLogin: string;
}

const Header: React.FC<HeaderProps> = ({ onLogout, children }) => {
  const router = useRouter();
  const [showDropdown, setShowDropdown] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Lấy thông tin user từ localStorage
    const userData = localStorage.getItem('user');
    if (userData && userData !== 'undefined' && userData !== 'null') {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('user');
        setUser(null);
      }
    } else {
      setUser(null);
    }
  }, []);
  // Đóng dropdown khi click bên ngoài
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (showDropdown && !target.closest('.relative')) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showDropdown]);

  const handleProfileClick = () => {
    setShowDropdown(false);
    router.push('/profile');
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
  return (
    <header className="sticky top-0 z-30 bg-gradient-to-r from-[#1B4B52] to-[#1A4A52] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Image
              className="h-8 w-auto dark:invert"
              src="/images/Logo 1 min.png"
              alt="Logo"
              width={100}
              height={25}
            />
            <h1 className="ml-4 text-xl font-bold text-[#C9A860] tracking-wide">
              Nam Sơn Land
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            {/* Greeting with user name */}
            {user && (
              <div className="text-sm text-[#C9A860] flex items-center gap-2">
                Chào mừng bạn, <span className="font-semibold">{user.username}</span>!
                {(user.role === 'admin' || user.role === 'Quản trị viên') && (
                  <span className="px-2 py-1 text-xs bg-red-600 text-white rounded-full font-bold">
                    ADMIN
                  </span>
                )}
              </div>
            )}
            
            {/* Avatar Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center space-x-2 p-2 rounded-full hover:bg-white/10 transition-colors duration-200"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-[#C9A860] to-[#E5D4A6] rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-sm font-bold text-[#1A3F47]">
                    {user?.username?.charAt(0) || 'A'}
                  </span>
                </div>
                <svg 
                  className={`w-4 h-4 text-[#C9A860] transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                  {/* User Info */}
                  <div className="px-4 py-3 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#C9A860] to-[#E5D4A6] rounded-full flex items-center justify-center">
                        <span className="text-lg font-bold text-[#1A3F47]">
                          {user?.username?.charAt(0) || 'A'}
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold text-[#1A3F47]">{user?.username}</div>
                        <div className="text-sm text-gray-500">{user?.email}</div>
                        <div className="text-xs text-[#C9A860] font-medium">{getRoleDisplay(user?.role || 'user')}</div>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="py-1">
                    <button 
                      onClick={handleProfileClick}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <svg className="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      Thông tin cá nhân
                    </button>
                    
                    <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      <svg className="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      Cài đặt
                    </button>

                    <div className="border-t border-gray-100 my-1"></div>
                    
                    {onLogout && (
                      <button
                        onClick={() => {
                          setShowDropdown(false);
                          onLogout();
                        }}
                        className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Đăng xuất
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
