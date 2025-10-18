'use client';

import React, { useState } from 'react';
import { SectionForm, ToastContainer, useToast } from '../components';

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

export default function SectionFormExample() {
  const [mode, setMode] = useState<'create' | 'edit'>('create');
  const [isLoading, setIsLoading] = useState(false);
  const { toasts, removeToast, showSuccess, showError } = useToast();

  // Sample data for edit mode
  const sampleData: SectionFormData = {
    name: 'Hero Section Cơ Bản',
    type: 'hero',
    code: 'hero_01',
    previewImage: 'https://via.placeholder.com/400x200',
    fields: [
      {
        title: 'Tiêu đề chính',
        type: 'text',
        defaultValue: 'Chào mừng đến với trang của chúng tôi!',
        order: 1
      },
      {
        title: 'Ảnh nền',
        type: 'image',
        defaultValue: 'https://via.placeholder.com/800x400',
        order: 2
      },
      {
        title: 'Mô tả ngắn',
        type: 'text',
        defaultValue: 'Khám phá những tính năng tuyệt vời của chúng tôi',
        order: 3
      }
    ]
  };

  const handleSubmit = async (data: SectionFormData) => {
    setIsLoading(true);
    console.log('Form submitted:', data);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    showSuccess(
      mode === 'create' ? 'Tạo thành công!' : 'Cập nhật thành công!',
      `Section "${data.name}" đã được ${mode === 'create' ? 'tạo' : 'cập nhật'} với ${data.fields.length} trường dữ liệu`
    );
    
    setIsLoading(false);
  };

  const handleCancel = () => {
    console.log('Form cancelled');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Section Form Example
          </h1>
          
          {/* Mode Toggle */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setMode('create')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                mode === 'create'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Create Mode
            </button>
            <button
              onClick={() => setMode('edit')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                mode === 'edit'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Edit Mode (with sample data)
            </button>
          </div>

          <p className="text-gray-600">
            Test the section form with dynamic fields, drag & drop reordering, and field management.
          </p>
        </div>

        {/* Form */}
        <SectionForm
          mode={mode}
          initialData={mode === 'edit' ? sampleData : undefined}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={isLoading}
        />

        {/* Instructions */}
        <div className="mt-8 p-6 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-3">Instructions:</h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>• <strong>Add Fields:</strong> Click "Thêm trường" to add new fields</li>
            <li>• <strong>Field Types:</strong> Choose between Text and Image field types</li>
            <li>• <strong>Drag & Drop:</strong> Drag fields by the grip handle to reorder</li>
            <li>• <strong>Remove Fields:</strong> Click the trash icon to remove fields</li>
            <li>• <strong>Auto Order:</strong> Order numbers update automatically</li>
            <li>• <strong>Switch Modes:</strong> Toggle between Create and Edit to see different behaviors</li>
          </ul>
        </div>

        {/* Sample JSON Output */}
        <div className="mt-8 p-6 bg-gray-100 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-3">Expected JSON Structure:</h3>
          <pre className="text-xs text-gray-700 overflow-x-auto">
{JSON.stringify({
  "type": "hero",
  "code": "hero_01", 
  "name": "Hero Section Cơ Bản",
  "previewImage": "https://cdn.site.com/hero-preview.jpg",
  "fields": [
    {
      "title": "Tiêu đề chính",
      "type": "text",
      "defaultValue": "Chào mừng đến với trang của chúng tôi!",
      "order": 1
    },
    {
      "title": "Ảnh nền", 
      "type": "image",
      "defaultValue": "https://cdn.site.com/bg.jpg",
      "order": 2
    }
  ]
}, null, 2)}
          </pre>
        </div>
      </div>

      {/* Toast Container */}
      <ToastContainer toasts={toasts} onRemoveToast={removeToast} />
    </div>
  );
}
