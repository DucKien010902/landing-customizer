'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useRole } from '../../../../hooks/useRole';
import { landingAPI, SectionTemplate } from '../../../../lib/api';
import SectionForm from '../../../../components/SectionForm';
import { ToastContainer, useToast } from '../../../../components';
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

export default function CreateSection() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { isAdmin } = useRole();
  const { toasts, removeToast, showSuccess, showError } = useToast();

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
    setLoading(true);
    try {
      const sectionData = convertToSectionTemplate(formData);
      const response = await landingAPI.createSectionTemplate(sectionData);
      
      if (response.success) {
        showSuccess('Thành công!', 'Tạo section template thành công');
        // Navigate back to sections list after a short delay
        setTimeout(() => {
          router.push('/admin/sections');
        }, 1500);
      } else {
        showError('Tạo thất bại', response.error || 'Không thể tạo section template');
      }
    } catch (error) {
      console.error('Create error:', error);
      showError('Lỗi hệ thống', 'Có lỗi xảy ra khi tạo section template');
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

  return (
    <div className="p-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-100 border-b border-green-200 -m-6 mb-8">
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
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Tạo Section Template Mới</h1>
              <p className="text-gray-600">Tạo một section template mới cho landing pages</p>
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
              Điền thông tin chi tiết cho section template mới
            </p>
          </div>

          <div className="p-6">
            <SectionForm
              onSubmit={handleSubmit}
              onCancel={() => router.push('/admin/sections')}
              isLoading={loading}
              mode="create"
            />
          </div>
        </div>
      </div>

      {/* Toast Container */}
      <ToastContainer toasts={toasts} onRemoveToast={removeToast} />
    </div>
  );
}
