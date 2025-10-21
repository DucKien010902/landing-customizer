'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useRole } from '../../../hooks/useRole';
import { landingAPI, SectionTemplate } from '../../../lib/api';
import { Pagination, ToastContainer, useToast } from '../../../components';
import { Layout, Plus, Edit, Eye, Trash2, Code, Image as ImageIcon } from 'lucide-react';

export default function AdminSections() {
  const [sections, setSections] = useState<SectionTemplate[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { isAdmin } = useRole();
  const { toasts, removeToast, showSuccess, showError } = useToast();

  // Fetch sections from API
  const fetchSections = async (page: number) => {
    setLoading(true);
    try {
      const response = await landingAPI.getSectionTemplates(page, 10);

      if (response.success && response.data) {
        console.log('API response data:', response.data);
        setSections(response.data.data || []);
        setTotalPages(response.data.totalPages || Math.ceil(response.data.total / 10));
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

  // Load sections on component mount and page change
  useEffect(() => {
    fetchSections(currentPage);
  }, [currentPage]);

  // Handle view section
  const handleViewSection = (section: SectionTemplate) => {
    // Navigate to view page or show modal
    router.push(`/admin/sections/view/${section._id}`);
  };

  // Handle edit section
  const handleEditSection = (section: SectionTemplate) => {
    router.push(`/admin/sections/edit/${section._id}`);
  };

  // Handle delete section
  const handleDeleteSection = async (section: SectionTemplate) => {
    if (!section._id) return;

    const confirmed = confirm(`Bạn có chắc chắn muốn xóa section "${section.name}"?`);
    if (!confirmed) return;

    try {
      const response = await landingAPI.deleteSectionTemplate(section._id);
      
      if (response.success) {
        showSuccess('Thành công!', 'Xóa section template thành công');
        // Refresh the list
        fetchSections(currentPage);
      } else {
        showError('Xóa thất bại', response.error || 'Không thể xóa section template');
      }
    } catch (error) {
      console.error('Delete error:', error);
      showError('Lỗi hệ thống', 'Có lỗi xảy ra khi xóa section template');
    }
  };

  // Check if user is admin
  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Không có quyền truy cập</h1>
          <p className="text-gray-600 mb-6">Bạn cần quyền admin để truy cập trang này.</p>
          <button
            onClick={() => router.push('/admin')}
            className="px-4 py-2 bg-[#C9A860] text-white rounded-lg hover:bg-[#B8975A] transition-colors"
          >
            Quay lại trang admin
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-100 border-b border-blue-200 -m-6 mb-8">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Quản lý Sections</h1>
              <p className="text-gray-600">Quản lý và tùy chỉnh các section templates cho landing pages</p>
            </div>
            <button
              onClick={() => router.push('/admin/sections/create')}
              className="flex items-center gap-2 px-6 py-3 bg-[#C9A860] text-white rounded-lg hover:bg-[#B8975A] transition-colors shadow-lg"
            >
              <Plus className="w-5 h-5" />
              Tạo Section Mới
            </button>
          </div>
        </div>
      </div>

      {/* Sections List */}
      <div className="bg-white rounded-lg border border-gray-200">
        {/* List Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <Layout className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">
              Danh sách Section Templates ({sections.length})
            </h2>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="px-6 py-12 text-center">
            <div className="inline-flex items-center gap-2 text-gray-600">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#C9A860]"></div>
              Đang tải...
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && sections.length === 0 && (
          <div className="px-6 py-12 text-center">
            <Layout className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Chưa có section templates</h3>
            <p className="text-gray-600 mb-6">Tạo section template đầu tiên để bắt đầu.</p>
            <button
              onClick={() => router.push('/admin/sections/create')}
              className="flex items-center gap-2 px-4 py-2 bg-[#C9A860] text-white rounded-lg hover:bg-[#B8975A] transition-colors mx-auto"
            >
              <Plus className="w-4 h-4" />
              Tạo Section Mới
            </button>
          </div>
        )}

        {/* Sections List */}
        {!loading && sections.length > 0 && (
          <div className="divide-y divide-gray-200">
            {sections.map((section) => (
              <div
                key={section._id}
                className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors"
              >
                {/* Section Info */}
                <div className="flex-1 pr-4">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-base font-medium text-gray-900">{section.name}</h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {section.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <Code className="w-4 h-4" />
                      <span>Code: {section.code.length > 50 ? `${section.code.substring(0, 50)}...` : section.code}</span>
                    </div>
                    {section.fields && (
                      <div>
                        <span className="font-medium">{section.fields.length}</span> fields
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleEditSection(section)}
                      className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-md transition-colors"
                    >
                      <Edit className="w-3 h-3" />
                      Chỉnh sửa
                    </button>
                    <button 
                      onClick={() => handleViewSection(section)}
                      className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-md transition-colors"
                    >
                      <Eye className="w-3 h-3" />
                      Xem
                    </button>
                    <button 
                      onClick={() => handleDeleteSection(section)}
                      className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                      Xóa
                    </button>
                  </div>
                </div>

                {/* Preview Image */}
                {section.previewImage && (
                  <div className="flex-shrink-0 w-32 h-20 overflow-hidden rounded-lg shadow-sm border border-gray-200">
                    <img
                      src={section.previewImage}
                      alt={section.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                      }}
                    />
                  </div>
                )}

                {/* Fallback Icon if no preview */}
                {!section.previewImage && (
                  <div className="flex-shrink-0 w-32 h-20 flex items-center justify-center bg-gray-100 rounded-lg border border-gray-200">
                    <ImageIcon className="w-8 h-8 text-gray-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && sections.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              loading={loading}
              showInfo={true}
              size="md"
            />
          </div>
        )}
      </div>

      {/* Toast Container */}
      <ToastContainer toasts={toasts} onRemoveToast={removeToast} />
    </div>
  );
}
