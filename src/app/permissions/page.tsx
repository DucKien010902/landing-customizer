'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ContentWrapper from '@/components/ContentWrapper';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
  lastLogin?: string;
  avatar?: string;
}

interface Permission {
  id: string;
  name: string;
  description: string;
  category: string;
}

// Mock data
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Nguyễn Văn Admin',
    email: 'admin@company.com',
    role: 'admin',
    status: 'active',
    createdAt: '2024-01-01',
    lastLogin: '2024-01-25',
    avatar: '/avatar-1.jpg'
  },
  {
    id: '2',
    name: 'Trần Thị Editor',
    email: 'editor@company.com',
    role: 'editor',
    status: 'active',
    createdAt: '2024-01-05',
    lastLogin: '2024-01-24',
    avatar: '/avatar-2.jpg'
  },
  {
    id: '3',
    name: 'Lê Văn Viewer',
    email: 'viewer@company.com',
    role: 'viewer',
    status: 'active',
    createdAt: '2024-01-10',
    lastLogin: '2024-01-23',
    avatar: '/avatar-3.jpg'
  },
  {
    id: '4',
    name: 'Phạm Thị Pending',
    email: 'pending@company.com',
    role: 'viewer',
    status: 'pending',
    createdAt: '2024-01-20',
    avatar: '/avatar-4.jpg'
  },
  {
    id: '5',
    name: 'Hoàng Văn Inactive',
    email: 'inactive@company.com',
    role: 'editor',
    status: 'inactive',
    createdAt: '2024-01-15',
    lastLogin: '2024-01-18',
    avatar: '/avatar-5.jpg'
  }
];

const roleConfig = {
  admin: {
    label: 'Quản trị viên',
    color: 'bg-red-100 text-red-800',
    description: 'Toàn quyền truy cập và quản lý hệ thống'
  },
  editor: {
    label: 'Biên tập viên',
    color: 'bg-blue-100 text-blue-800',
    description: 'Tạo và chỉnh sửa landing pages'
  },
  viewer: {
    label: 'Người xem',
    color: 'bg-gray-100 text-gray-800',
    description: 'Chỉ xem và sử dụng templates'
  }
};

const statusConfig = {
  active: {
    label: 'Hoạt động',
    color: 'bg-green-100 text-green-800',
    icon: '✅'
  },
  inactive: {
    label: 'Tạm khóa',
    color: 'bg-red-100 text-red-800',
    icon: '🚫'
  },
  pending: {
    label: 'Chờ duyệt',
    color: 'bg-yellow-100 text-yellow-800',
    icon: '⏳'
  }
};

export default function PermissionsPage() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [filterRole, setFilterRole] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddUser, setShowAddUser] = useState(false);
  const router = useRouter();

  const filteredUsers = users.filter(user => {
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesRole && matchesStatus && matchesSearch;
  });

  const handleChangeRole = (userId: string, newRole: 'admin' | 'editor' | 'viewer') => {
    setUsers(users => users.map(user => 
      user.id === userId ? { ...user, role: newRole } : user
    ));
  };

  const handleChangeStatus = (userId: string, newStatus: 'active' | 'inactive' | 'pending') => {
    setUsers(users => users.map(user => 
      user.id === userId ? { ...user, status: newStatus } : user
    ));
  };

  const handleDeleteUser = (userId: string) => {
    if (confirm('Bạn có chắc muốn xóa người dùng này?')) {
      setUsers(users => users.filter(user => user.id !== userId));
    }
  };

  return (
    <ContentWrapper>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#1A3F47] mb-2">
            Quản lý Phân quyền
          </h1>
          <p className="text-gray-600">
            Quản lý người dùng và phân quyền truy cập hệ thống
          </p>
        </div>

        {/* Filters and Search */}
        <div className="mb-6 flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Tìm kiếm theo tên hoặc email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860]"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860]"
            >
              <option value="all">Tất cả vai trò</option>
              <option value="admin">Quản trị viên</option>
              <option value="editor">Biên tập viên</option>
              <option value="viewer">Người xem</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860]"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="active">Hoạt động</option>
              <option value="inactive">Tạm khóa</option>
              <option value="pending">Chờ duyệt</option>
            </select>
            <button
              onClick={() => setShowAddUser(true)}
              className="px-4 py-2 bg-gradient-to-r from-[#C9A860] to-[#D4AF37] text-white rounded-lg hover:from-[#D4AF37] hover:to-[#E5D4A6] transition-all duration-200"
            >
              + Thêm người dùng
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-[#C9A860]/20 rounded-lg">
                <svg className="w-6 h-6 text-[#C9A860]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Tổng người dùng</p>
                <p className="text-2xl font-bold text-[#1A3F47]">{users.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Hoạt động</p>
                <p className="text-2xl font-bold text-[#1A3F47]">
                  {users.filter(u => u.status === 'active').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Chờ duyệt</p>
                <p className="text-2xl font-bold text-[#1A3F47]">
                  {users.filter(u => u.status === 'pending').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Quản trị viên</p>
                <p className="text-2xl font-bold text-[#1A3F47]">
                  {users.filter(u => u.role === 'admin').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Người dùng
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vai trò
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Trạng thái
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Đăng nhập cuối
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#C9A860] to-[#D4AF37] rounded-full flex items-center justify-center mr-4">
                          <span className="text-white text-sm font-medium">
                            {user.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-[#1A3F47]">
                            {user.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={user.role}
                        onChange={(e) => handleChangeRole(user.id, e.target.value as any)}
                        className="text-sm border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860]"
                      >
                        <option value="admin">Quản trị viên</option>
                        <option value="editor">Biên tập viên</option>
                        <option value="viewer">Người xem</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={user.status}
                        onChange={(e) => handleChangeStatus(user.id, e.target.value as any)}
                        className="text-sm border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860]"
                      >
                        <option value="active">Hoạt động</option>
                        <option value="inactive">Tạm khóa</option>
                        <option value="pending">Chờ duyệt</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString('vi-VN') : 'Chưa đăng nhập'}
                    </td>
                    <td className="px-6 py-4 text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="text-red-600 hover:text-red-900"
                          title="Xóa người dùng"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Role Descriptions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(roleConfig).map(([role, config]) => (
            <div key={role} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center mb-2">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
                  {config.label}
                </span>
              </div>
              <p className="text-sm text-gray-600">
                {config.description}
              </p>
            </div>
          ))}
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">👥</div>
            <h3 className="text-lg font-medium text-[#1A3F47] mb-2">
              Không tìm thấy người dùng
            </h3>
            <p className="text-gray-600 mb-4">
              Thử thay đổi bộ lọc hoặc thêm người dùng mới
            </p>
            <button
              onClick={() => setShowAddUser(true)}
              className="px-4 py-2 bg-gradient-to-r from-[#C9A860] to-[#D4AF37] text-white rounded-lg hover:from-[#D4AF37] hover:to-[#E5D4A6] transition-all duration-200"
            >
              Thêm người dùng
            </button>
          </div>
        )}
      </div>
    </ContentWrapper>
  );
}
