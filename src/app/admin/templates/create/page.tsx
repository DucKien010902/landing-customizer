'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { landingAPI } from '../../../../lib/api';
import { SectionForm, ToastContainer, useToast } from '../../../../components';
import { ArrowLeft } from 'lucide-react';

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

export default function CreateSectionTemplate() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toasts, removeToast, showSuccess, showError } = useToast();

  const handleSubmit = async (data: SectionFormData) => {
    setIsLoading(true);
    try {
      const response = await landingAPI.createSectionTemplate(data);
      
      if (response.success) {
        showSuccess('Thành công!', 'Tạo section template thành công');
        setTimeout(() => {
          router.push('/admin/templates');
        }, 1500);
      } else {
        showError('Tạo mới thất bại', response.error || 'Không thể tạo section template');
      }
    } catch (error) {
      console.error('Create error:', error);
      showError('Lỗi hệ thống', 'Có lỗi xảy ra khi tạo section template');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    router.push('/admin/templates');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={handleCancel}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại danh sách
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Tạo mới Section Template</h1>
          <p className="text-gray-600 mt-2">
            Tạo một section template mới với thông tin chi tiết và ảnh preview
          </p>
        </div>

        {/* Form */}
        <SectionForm
          mode="create"
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={isLoading}
        />
      </div>

      {/* Toast Container */}
      <ToastContainer toasts={toasts} onRemoveToast={removeToast} />
    </div>
  );
}
