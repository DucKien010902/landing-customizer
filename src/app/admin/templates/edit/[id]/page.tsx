'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { landingAPI } from '../../../../../lib/api';
import { SectionForm, ToastContainer, useToast } from '../../../../../components';
import { ArrowLeft, Loader2 } from 'lucide-react';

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

export default function EditSectionTemplate() {
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [sectionData, setSectionData] = useState<SectionFormData | null>(null);
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const { toasts, removeToast, showSuccess, showError } = useToast();

  // Load section data
  useEffect(() => {
    const loadSectionData = async () => {
      if (!id) return;

      setIsLoadingData(true);
      try {
        const response = await landingAPI.getSectionTemplate(id);
        
        if (response.success && (response.data as any).data) {
          setSectionData({
            name: (response.data as any).data.name || '',
            type: (response.data as any).data.type || '',
            code: (response.data as any).data.code || '',
            previewImage: (response.data as any).data.previewImage || '',
            fields: (response.data as any).data.fields || []
          });
        } else {
          showError('Lỗi tải dữ liệu', response.error || 'Không thể tải dữ liệu section');
          router.push('/admin/templates');
        }
      } catch (error) {
        console.error('Load error:', error);
        showError('Lỗi hệ thống', 'Có lỗi xảy ra khi tải dữ liệu section');
        router.push('/admin/templates');
      } finally {
        setIsLoadingData(false);
      }
    };

    loadSectionData();
  }, [id, router]);

  const handleSubmit = async (data: SectionFormData) => {
    if (!id) return;

    setIsLoading(true);
    try {
      const response = await landingAPI.updateSectionTemplate(id, data);
      
      if (response.success) {
        showSuccess('Thành công!', 'Cập nhật section template thành công');
        setTimeout(() => {
          router.push('/admin/templates');
        }, 1500);
      } else {
        showError('Cập nhật thất bại', response.error || 'Không thể cập nhật section template');
      }
    } catch (error) {
      console.error('Update error:', error);
      showError('Lỗi hệ thống', 'Có lỗi xảy ra khi cập nhật section template');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    router.push('/admin/templates');
  };

  if (isLoadingData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#C9A860] mx-auto mb-4" />
          <p className="text-gray-600">Đang tải dữ liệu...</p>
        </div>
      </div>
    );
  }

  if (!sectionData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Không thể tải dữ liệu section</p>
          <button
            onClick={handleCancel}
            className="px-4 py-2 bg-[#C9A860] text-white rounded-md hover:bg-[#B8975A] transition-colors"
          >
            Quay lại danh sách
          </button>
        </div>
      </div>
    );
  }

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
          <h1 className="text-3xl font-bold text-gray-900">Chỉnh sửa Section Template</h1>
          <p className="text-gray-600 mt-2">
            Cập nhật thông tin section template: {sectionData.name}
          </p>
        </div>

        {/* Debug info */}
        {/* <div className="mb-4 p-4 bg-gray-100 rounded-lg">
          <h3 className="font-semibold mb-2">Debug Info:</h3>
          <p><strong>Section ID:</strong> {id}</p>
          <p><strong>Section Data:</strong> {JSON.stringify(sectionData, null, 2)}</p>
        </div> */}

        {/* Form */}
        <SectionForm
          mode="edit"
          initialData={sectionData}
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
