'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useRole } from '../../../hooks/useRole';
import { landingAPI } from '../../../lib/api';
import { Pagination, ToastContainer, useToast } from '../../../components';
import { Layout, Palette, FileText, Image, Code, Settings, ArrowLeft, Tag, List, Plus, Edit, Eye, Trash2 } from 'lucide-react';

interface Section {
  _id?: string;
  name: string;
  type: string;
  code: string;
  previewImage: string;
}

export default function AdminTemplates() {
  const [activeTab, setActiveTab] = useState('tags');
  const [sections, setSections] = useState<Section[]>([]);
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
      const response = await landingAPI.getSectionTemplates(page, 5);

      if (response.success && response.data) {
        console.log('API response data:', response.data);
        console.log('Sections array:', response.data.data);
        setSections(response.data.data || []);
        setTotalPages(response.data.totalPages || Math.ceil(response.data.total / 5));
      } else {
        console.error('API Error:', response.error);
        setSections([]);
      }
    } catch (error) {
      console.error('Error fetching sections:', error);
      setSections([]);
    } finally {
      setLoading(false);
    }
  };

  // Gọi fetchSections ngay khi component mount
  useEffect(() => {
    fetchSections(currentPage);
  }, []);

  // Gọi lại khi currentPage thay đổi
  useEffect(() => {
    fetchSections(currentPage);
  }, [currentPage]);

  // Handle view section
  const handleViewSection = (section: Section) => {
    // TODO: Implement view modal or navigate to view page
    alert(`Xem section: ${section.name}\nType: ${section.type}\nCode: ${section.code}`);
  };

  // Handle delete section
  const handleDeleteSection = async (section: Section) => {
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

  // AuthGuard handles authentication and authorization

  return (
    <div className="p-6">
      {/* Header */}
      {/* <div className="bg-gradient-to-r from-red-50 to-red-100 border-b border-red-200 -m-6 mb-8">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">QL mẫu</h1>
              <p className="text-gray-600">Quản lý và tùy chỉnh các mẫu giao diện website</p>
            </div>
          </div>
        </div>
      </div> */}

      {/* Tab Navigation */}
      <div className="mb-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('tags')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'tags'
                ? 'border-[#C9A860] text-[#C9A860]'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
            >
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Quản lý Tag
              </div>
            </button>
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'tags' && (
        <div>
          {/* Section List Header */}
          <div className="bg-white rounded-lg border border-gray-200 mb-6">
            {/* Header with Create Button */}
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <List className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg font-semibold text-gray-900">Danh sách Section Templates</h2>
              </div>
              <button
                onClick={() => router.push('/admin/templates/create')}
                className="flex items-center gap-2 px-4 py-2 bg-[#C9A860] text-white rounded-lg hover:bg-[#B8975A] transition-colors"
              >
                <Plus className="w-4 h-4" />
                Tạo mới
              </button>
            </div>
            <div className="divide-y divide-gray-200">
              {sections.map((section) => (
                <div
                  key={section._id || section.code}
                  className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors"
                >
                  {/* Cột trái: thông tin section */}
                  <div className="flex-1 pr-4">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-base font-medium text-gray-900">{section.name}</h3>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {section.type}
                      </span>
                    </div>

                    <p className="text-sm text-gray-600 mb-2">
                      <span className="font-medium text-gray-700">Mã:</span> {section.code}
                    </p>

                    <div className="flex items-center gap-2 mt-3">
                      <button 
                        onClick={() => router.push(`/admin/templates/edit/${section._id}`)}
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

                  {/* Cột phải: ảnh preview */}
                  {section.previewImage && (
                    <div className="flex-shrink-0 w-32 h-20 overflow-hidden rounded-lg shadow-sm border border-gray-200">
                      <img
                        src={section.previewImage}
                        alt={section.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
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

          </div>
        </div>
      )}

      {/* Admin Notice */}
      {/* <div className="fixed bottom-0 left-0 w-full bg-red-50 border-t border-red-200 py-4">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-red-100 border border-red-200 rounded-full shadow">
            <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
            <span className="text-red-700 text-sm font-medium">
              Chỉ admin mới có thể truy cập và chỉnh sửa các mẫu này
            </span>
          </div>
        </div>
      </div> */}

      {/* Toast Container */}
      <ToastContainer toasts={toasts} onRemoveToast={removeToast} />
    </div>
  );
}
