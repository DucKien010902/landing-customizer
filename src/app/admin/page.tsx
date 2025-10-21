'use client';

import { useRouter } from 'next/navigation';
import { useRole } from '../../hooks/useRole';
import { Layout, FileText, Settings, Users, BarChart3, Plus, ArrowRight } from 'lucide-react';

export default function AdminDashboard() {
  const router = useRouter();
  const { isAdmin } = useRole();

  // Check if user is admin
  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Không có quyền truy cập</h1>
          <p className="text-gray-600 mb-6">Bạn cần quyền admin để truy cập trang này.</p>
          <button
            onClick={() => router.push('/home')}
            className="px-4 py-2 bg-[#C9A860] text-white rounded-lg hover:bg-[#B8975A] transition-colors"
          >
            Quay lại trang chủ
          </button>
        </div>
      </div>
    );
  }

  const adminModules = [
    {
      title: 'Quản lý Templates',
      description: 'Quản lý và tùy chỉnh các mẫu landing page',
      icon: FileText,
      href: '/admin/templates',
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      stats: 'Templates có sẵn'
    },
    {
      title: 'Quản lý Sections',
      description: 'Quản lý các section templates cho landing pages',
      icon: Layout,
      href: '/admin/sections',
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
      stats: 'Section templates'
    },
    {
      title: 'Quản lý Landing Pages',
      description: 'Xem và quản lý các landing pages đã tạo',
      icon: BarChart3,
      href: '/admin/landing-pages',
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
      stats: 'Landing pages'
    },
    {
      title: 'Quản lý Người dùng',
      description: 'Quản lý quyền và thông tin người dùng',
      icon: Users,
      href: '/admin/user-permissions',
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600',
      stats: 'Người dùng'
    }
  ];

  const quickActions = [
    {
      title: 'Tạo Template Mới',
      description: 'Tạo template landing page mới',
      href: '/admin/templates/create',
      icon: Plus,
      color: 'bg-[#C9A860]'
    },
    {
      title: 'Tạo Section Mới',
      description: 'Tạo section template mới',
      href: '/admin/sections/create',
      icon: Plus,
      color: 'bg-green-600'
    }
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200 -m-6 mb-8">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Home</h1>
              <p className="text-gray-600">Quản lý hệ thống Landing Page Customizer</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-lg">
              <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Admin Mode Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Thao tác nhanh</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={() => router.push(action.href)}
              className={`${action.color} text-white p-4 rounded-lg hover:opacity-90 transition-opacity text-left`}
            >
              <div className="flex items-center gap-3 mb-2">
                <action.icon className="w-5 h-5" />
                <span className="font-medium">{action.title}</span>
              </div>
              <p className="text-sm opacity-90">{action.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Admin Modules */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Modules quản lý</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {adminModules.map((module, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`${module.bgColor} p-3 rounded-lg`}>
                    <module.icon className={`w-6 h-6 ${module.textColor}`} />
                  </div>
                  <button
                    onClick={() => router.push(module.href)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{module.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{module.description}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{module.stats}</span>
                  <button
                    onClick={() => router.push(module.href)}
                    className={`px-3 py-1 text-xs font-medium ${module.textColor} ${module.bgColor} rounded-full hover:opacity-80 transition-opacity`}
                  >
                    Quản lý
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* System Info */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">Thông tin hệ thống</h2>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-[#C9A860] mb-1">Active</div>
              <div className="text-sm text-gray-600">Trạng thái hệ thống</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 mb-1">v1.0.0</div>
              <div className="text-sm text-gray-600">Phiên bản hiện tại</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-1">Admin</div>
              <div className="text-sm text-gray-600">Quyền truy cập</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
