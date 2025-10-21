'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useRole } from '../../hooks/useRole';
import { landingAPI, SectionTemplate } from '../../lib/api';
import ContentWrapper from '../../components/ContentWrapper';
import { ToastContainer, useToast } from '../../components';
import { Layout, Plus, Edit, Eye, Trash2, Code, Image as ImageIcon, Search, Filter } from 'lucide-react';

export default function SectionsPage() {
  const [sections, setSections] = useState<SectionTemplate[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const router = useRouter();
  const { isAdmin, isLoading: roleLoading } = useRole();
  const { toasts, removeToast, showSuccess, showError } = useToast();

  // Fetch sections from API
  const fetchSections = async () => {
    setLoading(true);
    try {
      const response = await landingAPI.getSectionTemplates(1, 50); // Get more sections for user view

      if (response.success && response.data) {
        setSections(response.data.data || []);
      } else {
        console.error('API Error:', response.error);
        setSections([]);
        showError('Lỗi tải dữ liệu', response.error || 'Không thể tải danh sách sections');
      }
    } catch (error) {
      console.error('Error fetching sections:', error);
      setSections([]);
      showError('Lỗi hệ thống', 'Có lỗi xảy ra khi tải danh sách sections');
    } finally {
      setLoading(false);
    }
  };

  // Check admin access
  useEffect(() => {
    if (!roleLoading && !isAdmin) {
      router.push('/home');
      return;
    }
  }, [isAdmin, roleLoading, router]);

  // Load sections on component mount
  useEffect(() => {
    if (!roleLoading && isAdmin) {
      fetchSections();
    }
  }, [isAdmin, roleLoading]);

  // Show loading while checking role
  if (roleLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#C9A860]"></div>
      </div>
    );
  }

  // Redirect if not admin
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

  // Filter sections based on search and type
  const filteredSections = sections.filter(section => {
    const matchesSearch = section.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         section.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || section.type === filterType;
    return matchesSearch && matchesType;
  });

  // Get unique section types for filter
  const sectionTypes = Array.from(new Set(sections.map(s => s.type)));

  // Handle view section details
  const handleViewSection = (section: SectionTemplate) => {
    if (isAdmin) {
      router.push(`/admin/sections/view/${section._id}`);
    } else {
      // For non-admin users, show a preview modal or navigate to a public view
      alert(`Xem section: ${section.name}\nType: ${section.type}`);
    }
  };

  // Handle edit section (admin only)
  const handleEditSection = (section: SectionTemplate) => {
    if (isAdmin) {
      router.push(`/admin/sections/edit/${section._id}`);
    }
  };

  // Handle delete section (admin only)
  const handleDeleteSection = async (section: SectionTemplate) => {
    if (!isAdmin || !section._id) return;

    const confirmed = confirm(`Bạn có chắc chắn muốn xóa section "${section.name}"?`);
    if (!confirmed) return;

    try {
      const response = await landingAPI.deleteSectionTemplate(section._id);
      
      if (response.success) {
        showSuccess('Thành công!', 'Xóa section template thành công');
        // Refresh the list
        fetchSections();
      } else {
        showError('Xóa thất bại', response.error || 'Không thể xóa section template');
      }
    } catch (error) {
      console.error('Delete error:', error);
      showError('Lỗi hệ thống', 'Có lỗi xảy ra khi xóa section template');
    }
  };

  return (
    <ContentWrapper>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[#1A3F47] mb-2">
                Thư viện Sections
              </h1>
              <p className="text-gray-600">
                Khám phá và sử dụng các section templates có sẵn
              </p>
            </div>
            {isAdmin && (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => router.push('/admin/sections')}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Layout className="w-4 h-4" />
                  Quản lý Admin
                </button>
                <button
                  onClick={() => router.push('/admin/sections/create')}
                  className="flex items-center gap-2 px-4 py-2 bg-[#C9A860] text-white rounded-lg hover:bg-[#B8975A] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Tạo Section Mới
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Tìm kiếm sections..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860]"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860]"
            >
              <option value="all">Tất cả loại</option>
              {sectionTypes.map(type => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="inline-flex items-center gap-2 text-gray-600">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#C9A860]"></div>
              Đang tải sections...
            </div>
          </div>
        )}

        {/* Sections Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSections.map((section) => (
              <div
                key={section._id}
                className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                {/* Preview Image */}
                <div className="aspect-video bg-gray-100 relative overflow-hidden">
                  {section.previewImage ? (
                    <img
                      src={section.previewImage}
                      alt={section.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = `
                            <div class="w-full h-full flex items-center justify-center bg-gray-100">
                              <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                              </svg>
                            </div>
                          `;
                        }
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100">
                      <ImageIcon className="w-12 h-12 text-gray-400" />
                    </div>
                  )}
                  
                  {/* Type Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {section.type}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{section.name}</h3>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Code className="w-4 h-4" />
                      <span>HTML/CSS</span>
                    </div>
                    {section.fields && (
                      <div>
                        <span className="font-medium">{section.fields.length}</span> fields
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => handleViewSection(section)}
                      className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-[#C9A860] hover:text-[#B8975A] hover:bg-[#C9A860]/10 rounded-md transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      Xem chi tiết
                    </button>
                    
                    {isAdmin && (
                      <div className="flex items-center gap-1">
                        <button 
                          onClick={() => handleEditSection(section)}
                          className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-md transition-colors"
                        >
                          <Edit className="w-3 h-3" />
                          Sửa
                        </button>
                        <button 
                          onClick={() => handleDeleteSection(section)}
                          className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition-colors"
                        >
                          <Trash2 className="w-3 h-3" />
                          Xóa
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredSections.length === 0 && (
          <div className="text-center py-12">
            <Layout className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {searchTerm || filterType !== 'all' ? 'Không tìm thấy sections' : 'Chưa có sections'}
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || filterType !== 'all' 
                ? 'Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc'
                : 'Chưa có section templates nào được tạo'
              }
            </p>
            {isAdmin && (
              <button
                onClick={() => router.push('/admin/sections/create')}
                className="flex items-center gap-2 px-4 py-2 bg-[#C9A860] text-white rounded-lg hover:bg-[#B8975A] transition-colors mx-auto"
              >
                <Plus className="w-4 h-4" />
                Tạo Section Đầu Tiên
              </button>
            )}
          </div>
        )}
      </div>

      {/* Toast Container */}
      <ToastContainer toasts={toasts} onRemoveToast={removeToast} />
    </ContentWrapper>
  );
}
