'use client';

import React from 'react';
import { ToastContainer, useToast } from '../components';

export default function ToastExample() {
  const { toasts, removeToast, showSuccess, showError, showWarning, showInfo } = useToast();

  const testToasts = () => {
    showSuccess('Thành công!', 'Đây là thông báo thành công với nội dung dài hơn để test việc hiển thị');
    
    setTimeout(() => {
      showError('Lỗi xảy ra!', 'Đây là thông báo lỗi với nội dung rất dài để kiểm tra xem toast có hiển thị đầy đủ không');
    }, 500);
    
    setTimeout(() => {
      showWarning('Cảnh báo!', 'Đây là thông báo cảnh báo');
    }, 1000);
    
    setTimeout(() => {
      showInfo('Thông tin', 'Đây là thông báo thông tin');
    }, 1500);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-8">Toast Notification Test</h1>
      
      <div className="space-y-4">
        <button
          onClick={testToasts}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Test All Toast Types
        </button>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => showSuccess('Thành công!', 'Thao tác đã được thực hiện thành công')}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Success Toast
          </button>
          
          <button
            onClick={() => showError('Lỗi!', 'Có lỗi xảy ra trong quá trình xử lý')}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Error Toast
          </button>
          
          <button
            onClick={() => showWarning('Cảnh báo!', 'Vui lòng kiểm tra lại thông tin')}
            className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
          >
            Warning Toast
          </button>
          
          <button
            onClick={() => showInfo('Thông tin', 'Đây là thông tin hữu ích cho bạn')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Info Toast
          </button>
        </div>
        
        <button
          onClick={() => showSuccess('Toast với nội dung rất dài', 'Đây là một thông báo có nội dung rất dài để kiểm tra xem toast có hiển thị đầy đủ và responsive tốt trên các kích thước màn hình khác nhau hay không. Nội dung này sẽ được wrap và hiển thị trên nhiều dòng.')}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          Long Content Toast
        </button>
      </div>

      {/* Debug info */}
      <div className="mt-8 p-4 bg-gray-100 rounded-lg">
        <h3 className="font-semibold mb-2">Active Toasts: {toasts.length}</h3>
        {toasts.map(toast => (
          <div key={toast.id} className="text-sm text-gray-600 mb-1">
            {toast.type}: {toast.title} - {toast.message}
          </div>
        ))}
      </div>

      {/* Toast Container */}
      <ToastContainer toasts={toasts} onRemoveToast={removeToast} />
    </div>
  );
}
