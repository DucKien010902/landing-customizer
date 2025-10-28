'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useRole } from '../../../../../hooks/useRole';
import { landingAPI, SectionTemplate } from '../../../../../lib/api';
import { ToastContainer, useToast } from '../../../../../components';
import { ArrowLeft, Edit, Code, Image as ImageIcon, Calendar, Tag, Settings } from 'lucide-react';

export default function ViewSection() {
  const [section, setSection] = useState<SectionTemplate | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const params = useParams();
  const { isAdmin } = useRole();
  const { toasts, removeToast, showError } = useToast();

  const sectionId = params.id as string;

  // Fetch section data
  const fetchSection = async () => {
    if (!sectionId) return;

    setLoading(true);
    try {
      const response = await landingAPI.getSectionTemplate(sectionId);
      console.log('Section data:', response);
      if (response.success && response.data) {
        setSection((response.data as any).data);
      } else {
        showError('Lỗi tải dữ liệu', response.error || 'Không thể tải thông tin section');
        router.push('/admin/sections');
      }
    } catch (error) {
      console.error('Fetch error:', error);
      showError('Lỗi hệ thống', 'Có lỗi xảy ra khi tải thông tin section');
      router.push('/admin/sections');
    } finally {
      setLoading(false);
    }
  };

  // Load section on component mount
  useEffect(() => {
    fetchSection();
  }, [sectionId]);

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

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#C9A860] mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải thông tin section...</p>
        </div>
      </div>
    );
  }

  // Section not found
  if (!section) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Không tìm thấy section</h1>
          <p className="text-gray-600 mb-6">Section template không tồn tại hoặc đã bị xóa.</p>
          <button
            onClick={() => router.push('/admin/sections')}
            className="px-4 py-2 bg-[#C9A860] text-white rounded-lg hover:bg-[#B8975A] transition-colors"
          >
            Quay lại danh sách
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-50 to-indigo-100 border-b border-purple-200 -m-6 mb-8">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <button
                  onClick={() => router.push('/admin/sections')}
                  className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-white/50 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Quay lại
                </button>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Chi tiết Section Template</h1>
              <p className="text-gray-600">Xem thông tin chi tiết của section template</p>
            </div>
            <button
              onClick={() => router.push(`/admin/sections/edit/${sectionId}`)}
              className="flex items-center gap-2 px-6 py-3 bg-[#C9A860] text-white rounded-lg hover:bg-[#B8975A] transition-colors shadow-lg"
            >
              <Edit className="w-5 h-5" />
              Chỉnh sửa
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Thông tin cơ bản</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tên Section</label>
                <p className="text-lg font-medium text-gray-900">{section.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Loại Section</label>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  <Tag className="w-4 h-4 mr-1" />
                  {section.type}
                </span>
              </div>
              {section.createdAt && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ngày tạo</label>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    {new Date(section.createdAt).toLocaleDateString('vi-VN')}
                  </div>
                </div>
              )}
              {section.updatedAt && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Cập nhật lần cuối</label>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    {new Date(section.updatedAt).toLocaleDateString('vi-VN')}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Code */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Code className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg font-semibold text-gray-900">Mã Section</h2>
              </div>
            </div>
            <div className="p-6">
              <pre className="bg-gray-50 rounded-lg p-4 overflow-x-auto text-sm">
                <code className="text-gray-800">{section.code}</code>
              </pre>
            </div>
          </div>

          {/* Fields */}
          {section.fields && section.fields.length > 0 && (
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-gray-600" />
                  <h2 className="text-lg font-semibold text-gray-900">Các trường dữ liệu</h2>
                  <span className="text-sm text-gray-500">({section.fields.length} trường)</span>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {section.fields.map((field, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-gray-900">{field.title}</h3>
                        <div className="flex items-center gap-2">
                          <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                            {field.type}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        <strong>Tên trường:</strong> {field.title}
                      </p>
                      {field.defaultValue && (
                        <p className="text-sm text-gray-600">
                          <strong>Giá trị mặc định:</strong> {String(field.defaultValue)}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Preview Image */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg font-semibold text-gray-900">Ảnh xem trước</h2>
              </div>
            </div>
            <div className="p-6">
              {section.previewImage ? (
                <div className="aspect-video w-full overflow-hidden rounded-lg border border-gray-200">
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
                            <div class="text-center">
                              <svg class="w-12 h-12 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                              </svg>
                              <p class="text-gray-500 text-sm">Không thể tải ảnh</p>
                            </div>
                          </div>
                        `;
                      }
                    }}
                  />
                </div>
              ) : (
                <div className="aspect-video w-full flex items-center justify-center bg-gray-100 rounded-lg border border-gray-200">
                  <div className="text-center">
                    <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500 text-sm">Không có ảnh xem trước</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Thao tác nhanh</h2>
            </div>
            <div className="p-6 space-y-3">
              <button
                onClick={() => router.push(`/admin/sections/edit/${sectionId}`)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#C9A860] text-white rounded-lg hover:bg-[#B8975A] transition-colors"
              >
                <Edit className="w-4 h-4" />
                Chỉnh sửa
              </button>
              <button
                onClick={() => router.push('/admin/sections')}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Quay lại danh sách
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Container */}
      <ToastContainer toasts={toasts} onRemoveToast={removeToast} />
    </div>
  );
}
