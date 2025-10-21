'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Upload, X, Image as ImageIcon, Loader2, Plus, Trash2, GripVertical, Type } from 'lucide-react';

interface FieldData {
  title: string;
  type: 'text' | 'image';
  defaultValue: string;
  order: number;
}

interface SectionFormData {
  name: string;
  type: string;
  code: string;
  previewImage: string;
  fields: FieldData[];
}

interface SectionFormProps {
  initialData?: Partial<SectionFormData>;
  onSubmit: (data: SectionFormData) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
  mode: 'create' | 'edit';
}

export default function SectionForm({
  initialData = {},
  onSubmit,
  onCancel,
  isLoading = false,
  mode
}: SectionFormProps) {
  const [formData, setFormData] = useState<SectionFormData>({
    name: initialData?.name || '',
    type: initialData?.type || '',
    code: initialData?.code || '',
    previewImage: initialData?.previewImage || '',
    fields: initialData?.fields || []
  });
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>(initialData?.previewImage || '');
  const [errors, setErrors] = useState<Partial<SectionFormData>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Update form data when individual fields change
  useEffect(() => {
    const newData = {
      name: initialData?.name || '',
      type: initialData?.type || '',
      code: initialData?.code || '',
      previewImage: initialData?.previewImage || '',
      fields: initialData?.fields || []
    };
    
    // Only update if there's actually a change
    setFormData(prevData => {
      if (JSON.stringify(prevData) !== JSON.stringify(newData)) {
        console.log('SectionForm updating form data:', newData);
        return newData;
      }
      return prevData;
    });
    
    setImagePreview(prev => {
      const newPreview = initialData?.previewImage || '';
      if (prev !== newPreview) {
        return newPreview;
      }
      return prev;
    });
  }, [initialData?.name, initialData?.type, initialData?.code, initialData?.previewImage, initialData?.fields]);

  const sectionTypes = [
    'header',
    'hero',
    'features',
    'about',
    'services',
    'testimonials',
    'contact',
    'footer',
    'custom',
    'navigation',
    'news',
  ];

  const handleInputChange = (field: keyof SectionFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleImageUpload = async (file: File) => {
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Vui lòng chọn file ảnh');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File ảnh không được vượt quá 5MB');
      return;
    }

    setUploadingImage(true);
    try {
      // Import API function dynamically to avoid circular imports
      const { landingAPI } = await import('../lib/api');
      const response = await landingAPI.uploadImage(file);
      
      if (response.success && response.data) {
        const imageUrl = response.data.url;
        setFormData(prev => ({ ...prev, previewImage: imageUrl }));
        setImagePreview(imageUrl);
      } else {
        alert('Upload ảnh thất bại: ' + (response.error || 'Unknown error'));
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload ảnh thất bại');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  const removeImage = () => {
    setFormData(prev => ({ ...prev, previewImage: '' }));
    setImagePreview('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Fields management functions
  const addField = () => {
    const newField: FieldData = {
      title: '',
      type: 'text',
      defaultValue: '',
      order: formData.fields.length + 1
    };
    setFormData(prev => ({
      ...prev,
      fields: [...prev.fields, newField]
    }));
  };

  const removeField = (index: number) => {
    setFormData(prev => ({
      ...prev,
      fields: prev.fields.filter((_, i) => i !== index).map((field, i) => ({
        ...field,
        order: i + 1
      }))
    }));
  };

  const updateField = (index: number, updates: Partial<FieldData>) => {
    setFormData(prev => ({
      ...prev,
      fields: prev.fields.map((field, i) => 
        i === index ? { ...field, ...updates } : field
      )
    }));
  };

  const moveField = (fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex) return;
    
    setFormData(prev => {
      const newFields = [...prev.fields];
      const [movedField] = newFields.splice(fromIndex, 1);
      newFields.splice(toIndex, 0, movedField);
      
      // Update order
      return {
        ...prev,
        fields: newFields.map((field, i) => ({
          ...field,
          order: i + 1
        }))
      };
    });
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<SectionFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Tên section là bắt buộc';
    }

    if (!formData.type.trim()) {
      newErrors.type = 'Loại section là bắt buộc';
    }

    if (!formData.code.trim()) {
      newErrors.code = 'Mã code là bắt buộc';
    }

    if (!formData.previewImage.trim()) {
      newErrors.previewImage = 'Ảnh preview là bắt buộc';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Submit error:', error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">
          {mode === 'create' ? 'Tạo mới Section' : 'Chỉnh sửa Section'}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Name Field */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Tên Section *
          </label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860] ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Nhập tên section..."
          />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>

        {/* Type Field */}
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
            Loại Section *
          </label>
          <select
            id="type"
            value={formData.type}
            onChange={(e) => handleInputChange('type', e.target.value)}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860] ${
              errors.type ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Chọn loại section...</option>
            {sectionTypes.map(type => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
          {errors.type && <p className="mt-1 text-sm text-red-600">{errors.type}</p>}
        </div>

        {/* Code Field */}
        <div>
          <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
            Mã Code *
          </label>
          <textarea
            id="code"
            rows={8}
            value={formData.code}
            onChange={(e) => handleInputChange('code', e.target.value)}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860] font-mono text-sm ${
              errors.code ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Nhập HTML/JSX code..."
          />
          {errors.code && <p className="mt-1 text-sm text-red-600">{errors.code}</p>}
        </div>

        {/* Preview Image Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ảnh Preview *
          </label>
          
          {/* Image Preview */}
          {imagePreview ? (
            <div className="relative mb-4">
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full h-48 object-cover rounded-lg border border-gray-300"
              />
              <button
                type="button"
                onClick={removeImage}
                className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="mb-4 w-full h-48 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Chưa có ảnh preview</p>
              </div>
            </div>
          )}

          {/* Upload Button */}
          <div className="flex items-center gap-4">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploadingImage}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {uploadingImage ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Upload className="w-4 h-4" />
              )}
              {uploadingImage ? 'Đang upload...' : 'Chọn ảnh'}
            </button>
            <span className="text-sm text-gray-500">
              Hỗ trợ: JPG, PNG, GIF (tối đa 5MB)
            </span>
          </div>
          
          {errors.previewImage && <p className="mt-1 text-sm text-red-600">{errors.previewImage}</p>}
        </div>

        {/* Fields Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="block text-sm font-medium text-gray-700">
              Các trường dữ liệu
            </label>
            <button
              type="button"
              onClick={addField}
              className="flex items-center gap-2 px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Thêm trường
            </button>
          </div>

          <div className="space-y-3">
            {formData.fields.map((field, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-4 bg-gray-50"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', index.toString());
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const fromIndex = parseInt(e.dataTransfer.getData('text/plain'));
                  moveField(fromIndex, index);
                }}
              >
                <div className="flex items-start gap-3">
                  {/* Drag Handle */}
                  <div className="cursor-move text-gray-400 mt-2">
                    <GripVertical className="w-4 h-4" />
                  </div>

                  {/* Field Content */}
                  <div className="flex-1 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {/* Field Title */}
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Tiêu đề trường
                        </label>
                        <input
                          type="text"
                          value={field.title}
                          onChange={(e) => updateField(index, { title: e.target.value })}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860]"
                          placeholder="Nhập tiêu đề..."
                        />
                      </div>

                      {/* Field Type */}
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Loại trường
                        </label>
                        <select
                          value={field.type}
                          onChange={(e) => updateField(index, { type: e.target.value as 'text' | 'image' })}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860]"
                        >
                          <option value="text">Text</option>
                          <option value="image">Image</option>
                        </select>
                      </div>
                    </div>

                    {/* Default Value */}
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Giá trị mặc định
                      </label>
                      <div className="flex items-center gap-2">
                        <div className="flex-shrink-0">
                          {field.type === 'text' ? (
                            <Type className="w-4 h-4 text-gray-400" />
                          ) : (
                            <ImageIcon className="w-4 h-4 text-gray-400" />
                          )}
                        </div>
                        <input
                          type={field.type === 'image' ? 'url' : 'text'}
                          value={field.defaultValue}
                          onChange={(e) => updateField(index, { defaultValue: e.target.value })}
                          className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860]"
                          placeholder={field.type === 'image' ? 'https://example.com/image.jpg' : 'Nhập text mặc định...'}
                        />
                      </div>
                    </div>

                    {/* Order Display */}
                    <div className="text-xs text-gray-500">
                      Thứ tự: {field.order}
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    type="button"
                    onClick={() => removeField(index)}
                    className="flex-shrink-0 p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            {formData.fields.length === 0 && (
              <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
                <div className="mb-2">
                  <Plus className="w-8 h-8 mx-auto text-gray-400" />
                </div>
                <p className="text-sm">Chưa có trường dữ liệu nào</p>
                <p className="text-xs">Click "Thêm trường" để bắt đầu</p>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Hủy
          </button>
          <button
            type="submit"
            disabled={isLoading || uploadingImage}
            className="flex items-center gap-2 px-6 py-2 bg-[#C9A860] text-white rounded-md hover:bg-[#B8975A] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            {mode === 'create' ? 'Tạo mới' : 'Cập nhật'}
          </button>
        </div>
      </form>
    </div>
  );
}
