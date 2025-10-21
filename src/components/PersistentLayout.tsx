'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from './Header';
import PageTransition from './PageTransition';
import { useRole } from '../hooks/useRole';
import React from 'react';

// Base menu items available to all users
const baseMenu = [
  {
    label: 'Home',
    path: '/home',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v6H8V5z" />
      </svg>
    )
  },
  {
    label: 'Chọn Template',
    path: '/templates',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    )
  }
];

// Admin-only menu items
const adminMenu = [
  {
    label: 'Sections',
    path: '/sections',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    adminOnly: true,
    badge: 'Admin'
  },
  {
    label: 'Phân quyền',
    path: '/permissions',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    adminOnly: true
  }
];

interface PersistentLayoutProps {
  children: React.ReactNode;
  showLayout?: boolean;
}

export default function PersistentLayout({ children, showLayout = true }: PersistentLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAdmin, isLoading } = useRole();
  
  // Initialize with false to match server render, then sync with localStorage
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Sync with localStorage after hydration
  useEffect(() => {
    const savedState = localStorage.getItem('sidebarCollapsed');
    if (savedState !== null) {
      setSidebarCollapsed(JSON.parse(savedState));
    }
    setIsHydrated(true);
  }, []);

  // Save sidebar state to localStorage when it changes
  const toggleSidebar = () => {
    const newState = !sidebarCollapsed;
    setSidebarCollapsed(newState);
    localStorage.setItem('sidebarCollapsed', JSON.stringify(newState));
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    router.push('/login');
  };

  // Don't show layout for login page
  if (!showLayout || pathname === '/login' || pathname === '/') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#1A3F47] to-[#0F3840]">
      <Header onLogout={handleLogout} />
      <div className="flex flex-1">
        {/* Sidebar - PERSISTENT */}
        {isHydrated && (
          <aside className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-gradient-to-b from-[#1B4B52] to-[#1A4A52] shadow-xl transition-all duration-300 ease-in-out hidden md:block sticky top-16 h-screen overflow-hidden relative border-r border-[#C9A860]/20`}>
          {/* Header với MENU title và Toggle Button */}
          <div className="flex items-center justify-between p-4 border-b border-[#C9A860]/30">
            {!sidebarCollapsed && (
              <div className="flex items-center gap-2 mb-3">
                <h2 className="text-xs font-semibold text-[#C9A860] uppercase tracking-wide">
                  Menu {isAdmin && <span className="ml-2 px-2 py-0.5 text-xs bg-red-600 text-white rounded-full">ADMIN</span>}
                </h2>
                <div className="flex-1 h-px bg-gradient-to-r from-[#C9A860]/50 to-transparent"></div>
              </div>
            )}
            <button
              onClick={toggleSidebar}
              className="w-8 h-8 bg-gradient-to-r from-[#C9A860] to-[#D4AF37] rounded-full shadow-lg hover:shadow-xl flex items-center justify-center hover:from-[#D4AF37] hover:to-[#E5D4A6] transition-all duration-300 border border-[#C9A860]/30"
            >
              <svg
                className={`w-4 h-4 text-white transition-transform duration-300 ease-in-out ${sidebarCollapsed ? 'rotate-0' : 'rotate-180'
                  }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 19l-7-7 7-7" />
              </svg>
            </button>
          </div>

          {/* Navigation */}
          <nav className="p-4 space-y-2">
            {/* Base menu items */}
            {baseMenu.map(item => (
              <Link
                key={item.path}
                href={item.path}
                prefetch={true}
                className={`flex items-center rounded-lg font-medium nav-transition group ${sidebarCollapsed ? 'justify-center px-3 py-3' : 'px-3 py-3'} ${pathname === item.path
                    ? 'bg-gradient-to-r from-[#C9A860]/30 to-[#D4AF37]/30 text-white shadow-sm border-l-4 border-[#C9A860]'
                    : 'text-white/80 hover:bg-gradient-to-r hover:from-[#C9A860]/20 hover:to-[#D4AF37]/20 hover:text-white'
                  }`}
                title={sidebarCollapsed ? item.label : ''}
              >
                <div className={`flex-shrink-0 ${pathname === item.path ? 'text-[#C9A860]' : 'text-white/60 group-hover:text-[#C9A860]'}`}>
                  {item.icon}
                </div>
                <span className={`ml-3 text-sm font-medium truncate overflow-hidden transition-all duration-300 ease-in-out ${sidebarCollapsed ? 'opacity-0 w-0 -translate-x-2' : 'opacity-100 w-auto translate-x-0'}`}>
                  {item.label}
                </span>
                <div className={`ml-auto w-2 h-2 bg-[#C9A860] rounded-full transition-all duration-300 ease-in-out ${sidebarCollapsed || pathname !== item.path ? 'opacity-0 scale-0' : 'opacity-100 scale-100'}`}></div>
              </Link>
            ))}
            
            {/* Admin menu items - Only show when user is admin */}
            {!isLoading && isAdmin && adminMenu.map(item => (
              <Link
                key={item.path}
                href={item.path}
                prefetch={true}
                className={`flex items-center rounded-lg font-medium nav-transition group ${sidebarCollapsed ? 'justify-center px-3 py-3' : 'px-3 py-3'} ${pathname === item.path
                    ? 'bg-gradient-to-r from-[#C9A860]/30 to-[#D4AF37]/30 text-white shadow-sm border-l-4 border-[#C9A860]'
                    : 'text-white/80 hover:bg-gradient-to-r hover:from-[#C9A860]/20 hover:to-[#D4AF37]/20 hover:text-white'
                  }`}
                title={sidebarCollapsed ? item.label : ''}
              >
                <div className={`flex-shrink-0 ${pathname === item.path ? 'text-[#C9A860]' : 'text-white/60 group-hover:text-[#C9A860]'}`}>
                  {item.icon}
                </div>
                <span className={`ml-3 text-sm font-medium truncate overflow-hidden transition-all duration-300 ease-in-out ${sidebarCollapsed ? 'opacity-0 w-0 -translate-x-2' : 'opacity-100 w-auto translate-x-0'}`}>
                  {item.label}
                  {item.badge && !sidebarCollapsed && (
                    <span className="ml-2 px-1.5 py-0.5 text-xs bg-[#C9A860] text-white rounded-full">
                      {item.badge}
                    </span>
                  )}
                </span>
                <div className={`ml-auto w-2 h-2 bg-[#C9A860] rounded-full transition-all duration-300 ease-in-out ${sidebarCollapsed || pathname !== item.path ? 'opacity-0 scale-0' : 'opacity-100 scale-100'}`}></div>
              </Link>
            ))}
          </nav>

          {/* Footer */}
          {!sidebarCollapsed && (
            <div className="absolute bottom-4 left-4 right-4">
              <div className="p-3 bg-black/20 rounded-lg border border-[#C9A860]/20">
                <p className="text-xs text-[#C9A860]/80 text-center">
                  Landing Customizer v1.6.27
                </p>
              </div>
            </div>
          )}
          </aside>
        )}

        {/* Mobile Menu Button */}
        {isHydrated && (
          <button
            onClick={toggleSidebar}
            className="md:hidden fixed top-20 left-4 z-50 p-2 bg-gradient-to-r from-[#C9A860] to-[#D4AF37] rounded-lg shadow-lg"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        )}

        {/* Main content - CHỈ PHẦN NÀY ĐƯỢC RELOAD */}
        <main className={`flex-1 bg-white rounded-tl-2xl shadow-lg transition-all duration-300 ${sidebarCollapsed ? 'ml-0' : 'ml-0'}`}>
          <div className="p-6">
            <PageTransition>
              {children}
            </PageTransition>
          </div>
        </main>
      </div>
    </div>
  );
}
