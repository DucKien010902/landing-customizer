'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useRole } from '../../../../../hooks/useRole';
import { landingAPI, SectionTemplate } from '../../../../../lib/api';
import SectionForm from '../../../../../components/SectionForm';
import { ToastContainer, useToast } from '../../../../../components';
import { ArrowLeft, Save } from 'lucide-react';

interface SectionFormData {
  name: string;
  type: string;
  code: string;
  previewImage: string;
  fields: Array<{
    title: string;
    type: 'text' | 'image';
    defaultValue: string;
    order: number;
  }>;
}

export default function EditSection() {
  const [section, setSection] = useState<SectionTemplate | null>(null);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const router = useRouter();
  const params = useParams();
  const { isAdmin } = useRole();
  const { toasts, removeToast, showSuccess, showError } = useToast();

  const sectionId = params.id as string;

  // Fetch section data
  const fetchSection = async () => {
    if (!sectionId) return;

    setInitialLoading(true);
    try {
      const response = await landingAPI.getSectionTemplate(sectionId);
      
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
      setInitialLoading(false);
    }
  };

  // Load section on component mount
  useEffect(() => {
    fetchSection();
  }, [sectionId]);

  // Convert SectionTemplate to SectionFormData format
  const convertToFormData = (section: SectionTemplate): Partial<SectionFormData> => {
    return {
      name: section.name,
      type: section.type,
      code: section.code,
      previewImage: section.previewImage,
      fields: section.fields?.map((field, index) => ({
        title: field.title,
        type: field.type as 'text' | 'image',
        defaultValue: field.defaultValue || '',
        order: index
      })) || []
    };
  };

  // Convert SectionFormData to SectionTemplate format
  const convertToSectionTemplate = (formData: SectionFormData): Omit<SectionTemplate, '_id' | 'createdAt' | 'updatedAt'> => {
    return {
      name: formData.name,
      type: formData.type,
      code: formData.code,
      previewImage: formData.previewImage,
      fields: formData.fields.map(field => ({
        title: field.title.toLowerCase().replace(/\s+/g, '_'),
        type: field.type,
        defaultValue: field.defaultValue,
        order: field.order
      }))
    };
  };

  // Handle form submission
  const handleSubmit = async (formData: SectionFormData) => {
    if (!sectionId) return;

    setLoading(true);
    try {
      const sectionData = convertToSectionTemplate(formData);
      const response = await landingAPI.updateSectionTemplate(sectionId, sectionData);
      
      if (response.success) {
        showSuccess('Thành công!', 'Cập nhật section template thành công');
        // Navigate back to sections list after a short delay
        setTimeout(() => {
          router.push('/admin/sections');
        }, 1500);
      } else {
        showError('Cập nhật thất bại', response.error || 'Không thể cập nhật section template');
      }
    } catch (error) {
      console.error('Update error:', error);
      showError('Lỗi hệ thống', 'Có lỗi xảy ra khi cập nhật section template');
    } finally {
      setLoading(false);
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

  // Loading state
  if (initialLoading) {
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
      <div className="bg-gradient-to-r from-amber-50 to-yellow-100 border-b border-amber-200 -m-6 mb-8">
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
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Chỉnh sửa Section Template</h1>
              <p className="text-gray-600">Cập nhật thông tin section template: <span className="font-medium">{section.name}</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Form Container */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Thông tin Section Template</h2>
            <p className="text-sm text-gray-600 mt-1">
              Chỉnh sửa thông tin chi tiết cho section template
            </p>
          </div>

          <div className="p-6">
            <SectionForm
              initialData={section ? convertToFormData(section) : undefined}
              onSubmit={handleSubmit}
              onCancel={() => router.push('/admin/sections')}
              isLoading={loading}
              mode="edit"
            />
          </div>
        </div>
      </div>

      {/* Toast Container */}
      <ToastContainer toasts={toasts} onRemoveToast={removeToast} />
    </div>
  );
}
