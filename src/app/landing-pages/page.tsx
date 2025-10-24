'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ContentWrapper from '@/components/ContentWrapper';
import ImageUpload from '@/components/ImageUpload';

interface LandingPage {
  id: string;
  name: string;
  template: string;
  status: 'completed' | 'in-progress' | 'draft';
  createdAt: string;
  lastModified: string;
  url?: string;
  thumbnail?: string;
}

// Mock data - trong thực tế sẽ lấy từ API
const mockLandingPages: LandingPage[] = [
  {
    id: '1',
    name: 'Landing Page Doanh nghiệp ABC',
    template: 'Business Template',
    status: 'completed',
    createdAt: '2024-01-15',
    lastModified: '2024-01-20',
    url: 'https://abc-company.com',
    thumbnail: '/landing-1.jpg'
  },
  {
    id: '2',
    name: 'Portfolio John Doe',
    template: 'Portfolio Template',
    status: 'in-progress',
    createdAt: '2024-01-18',
    lastModified: '2024-01-22',
    thumbnail: '/landing-2.jpg'
  },
  {
    id: '3',
    name: 'E-commerce Fashion Store',
    template: 'E-commerce Template',
    status: 'draft',
    createdAt: '2024-01-20',
    lastModified: '2024-01-20',
    thumbnail: '/landing-3.jpg'
  },
  {
    id: '4',
    name: 'Restaurant Phở Hà Nội',
    template: 'Restaurant Template',
    status: 'completed',
    createdAt: '2024-01-10',
    lastModified: '2024-01-25',
    url: 'https://pho-hanoi.com',
    thumbnail: '/landing-4.jpg'
  },
  {
    id: '5',
    name: 'SaaS Product Landing',
    template: 'SaaS Template',
    status: 'in-progress',
    createdAt: '2024-01-22',
    lastModified: '2024-01-23',
    thumbnail: '/landing-5.jpg'
  }
];

const statusConfig = {
  completed: {
    label: 'Hoàn thành',
    color: 'bg-green-100 text-green-800',
    icon: '✅'
  },
  'in-progress': {
    label: 'Đang làm',
    color: 'bg-yellow-100 text-yellow-800',
    icon: '🔄'
  },
  draft: {
    label: 'Nháp',
    color: 'bg-gray-100 text-gray-800',
    icon: '📝'
  }
};

export default function LandingPagesPage() {
  const [landingPages, setLandingPages] = useState<LandingPage[]>(mockLandingPages);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingThumbnail, setEditingThumbnail] = useState<string | null>(null);
  const router = useRouter();

  const filteredPages = landingPages.filter(page => {
    const matchesStatus = filterStatus === 'all' || page.status === filterStatus;
    const matchesSearch = page.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         page.template.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleEdit = (pageId: string) => {
    // Chuyển sang màn custom với pageId
    router.push(`/custom?id=${pageId}`);
  };

  const handleView = (url: string) => {
    window.open(url, '_blank');
  };

  const handleDelete = (pageId: string) => {
    if (confirm('Bạn có chắc muốn xóa landing page này?')) {
      setLandingPages(pages => pages.filter(p => p.id !== pageId));
    }
  };

  const handleThumbnailUpdate = (pageId: string, thumbnailUrl: string) => {
    setLandingPages(pages => 
      pages.map(page => 
        page.id === pageId 
          ? { ...page, thumbnail: thumbnailUrl }
          : page
      )
    );
    setEditingThumbnail(null);
  };

  return (
    <ContentWrapper>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#1A3F47] mb-2">
            Danh sách Landing Pages
          </h1>
          <p className="text-gray-600">
            Quản lý tất cả landing pages đã tạo
          </p>
        </div>

        {/* Filters and Search */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Tìm kiếm landing page..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860]"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860]"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="completed">Hoàn thành</option>
              <option value="in-progress">Đang làm</option>
              <option value="draft">Nháp</option>
            </select>
            <button
              onClick={() => router.push('/templates')}
              className="px-4 py-2 bg-gradient-to-r from-[#C9A860] to-[#D4AF37] text-white rounded-lg hover:from-[#D4AF37] hover:to-[#E5D4A6] transition-all duration-200"
            >
              + Tạo mới
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-[#C9A860]/20 rounded-lg">
                <svg className="w-6 h-6 text-[#C9A860]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Tổng số</p>
                <p className="text-2xl font-bold text-[#1A3F47]">{landingPages.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Hoàn thành</p>
                <p className="text-2xl font-bold text-[#1A3F47]">
                  {landingPages.filter(p => p.status === 'completed').length}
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
                <p className="text-sm text-gray-600">Đang làm</p>
                <p className="text-2xl font-bold text-[#1A3F47]">
                  {landingPages.filter(p => p.status === 'in-progress').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-gray-100 rounded-lg">
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Nháp</p>
                <p className="text-2xl font-bold text-[#1A3F47]">
                  {landingPages.filter(p => p.status === 'draft').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Landing Pages List */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Landing Page
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Template
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Trạng thái
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Cập nhật
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredPages.map((page) => (
                  <tr key={page.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="relative group mr-4">
                          {page.thumbnail ? (
                            <img
                              src={page.thumbnail}
                              alt={page.name}
                              className="w-12 h-12 object-cover rounded-lg border border-gray-200"
                            />
                          ) : (
                            <div className="w-12 h-12 bg-gradient-to-br from-[#C9A860] to-[#D4AF37] rounded-lg flex items-center justify-center">
                              <span className="text-white text-lg">🌐</span>
                            </div>
                          )}
                          <button
                            onClick={() => setEditingThumbnail(page.id)}
                            className="absolute inset-0 bg-black/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                            title="Cập nhật thumbnail"
                          >
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                          </button>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-[#1A3F47]">
                            {page.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            Tạo: {new Date(page.createdAt).toLocaleDateString('vi-VN')}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#1A3F47]">
                      {page.template}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig[page.status].color}`}>
                        <span className="mr-1">{statusConfig[page.status].icon}</span>
                        {statusConfig[page.status].label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(page.lastModified).toLocaleDateString('vi-VN')}
                    </td>
                    <td className="px-6 py-4 text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        {page.url && (
                          <button
                            onClick={() => handleView(page.url!)}
                            className="text-green-600 hover:text-green-900"
                            title="Xem trang"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </button>
                        )}
                        <button
                          onClick={() => handleEdit(page.id)}
                          className="text-[#C9A860] hover:text-[#D4AF37]"
                          title="Chỉnh sửa"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDelete(page.id)}
                          className="text-red-600 hover:text-red-900"
                          title="Xóa"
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

        {filteredPages.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📄</div>
            <h3 className="text-lg font-medium text-[#1A3F47] mb-2">
              Chưa có landing page nào
            </h3>
            <p className="text-gray-600 mb-4">
              Bắt đầu tạo landing page đầu tiên của bạn
            </p>
            <button
              onClick={() => router.push('/templates')}
              className="px-4 py-2 bg-gradient-to-r from-[#C9A860] to-[#D4AF37] text-white rounded-lg hover:from-[#D4AF37] hover:to-[#E5D4A6] transition-all duration-200"
            >
              Chọn Template
            </button>
          </div>
        )}

        {/* Thumbnail Upload Modal */}
        {editingThumbnail && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Cập nhật Thumbnail
                </h3>
                <button
                  onClick={() => setEditingThumbnail(null)}
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-4">
                  Chọn ảnh thumbnail mới cho landing page này. Bạn có thể cắt ảnh để phù hợp với kích thước hiển thị.
                </p>
                
                <ImageUpload
                  value={landingPages.find(p => p.id === editingThumbnail)?.thumbnail || ''}
                  onChange={(url) => handleThumbnailUpdate(editingThumbnail, url)}
                  placeholder="Chọn ảnh thumbnail..."
                />
              </div>
              
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setEditingThumbnail(null)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Hủy
                </button>
                <button
                  onClick={() => setEditingThumbnail(null)}
                  className="px-4 py-2 bg-[#C9A860] hover:bg-[#B8975A] text-white rounded-lg transition-colors"
                >
                  Xong
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ContentWrapper>
  );
}
