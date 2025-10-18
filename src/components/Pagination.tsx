'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  loading?: boolean;
  showInfo?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  maxVisiblePages?: number;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  loading = false,
  showInfo = true,
  className = '',
  size = 'md',
  maxVisiblePages = 5
}: PaginationProps) {
  // Không hiển thị nếu chỉ có 1 trang hoặc không có trang nào
  if (totalPages <= 1) return null;

  // Size variants
  const sizeClasses = {
    sm: {
      button: 'px-2 py-1 text-xs',
      icon: 'w-3 h-3',
      info: 'text-xs'
    },
    md: {
      button: 'px-3 py-1 text-sm',
      icon: 'w-4 h-4',
      info: 'text-sm'
    },
    lg: {
      button: 'px-4 py-2 text-base',
      icon: 'w-5 h-5',
      info: 'text-base'
    }
  };

  const sizes = sizeClasses[size];

  // Tính toán các trang hiển thị
  const getVisiblePages = () => {
    const pages: (number | string)[] = [];
    const halfVisible = Math.floor(maxVisiblePages / 2);

    if (totalPages <= maxVisiblePages) {
      // Hiển thị tất cả trang nếu ít hơn maxVisiblePages
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Logic phức tạp hơn cho nhiều trang
      let startPage = Math.max(1, currentPage - halfVisible);
      let endPage = Math.min(totalPages, currentPage + halfVisible);

      // Điều chỉnh nếu cần
      if (endPage - startPage + 1 < maxVisiblePages) {
        if (startPage === 1) {
          endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
        } else {
          startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }
      }

      // Thêm trang đầu và dấu ... nếu cần
      if (startPage > 1) {
        pages.push(1);
        if (startPage > 2) {
          pages.push('...');
        }
      }

      // Thêm các trang ở giữa
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }

      // Thêm dấu ... và trang cuối nếu cần
      if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
          pages.push('...');
        }
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const visiblePages = getVisiblePages();

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages && page !== currentPage && !loading) {
      onPageChange(page);
    }
  };

  const handlePrevious = () => {
    handlePageChange(currentPage - 1);
  };

  const handleNext = () => {
    handlePageChange(currentPage + 1);
  };

  return (
    <div className={`flex items-center justify-between ${className}`}>
      {/* Thông tin trang */}
      {showInfo && (
        <div className={`text-gray-700 font-medium ${sizes.info}`}>
          Trang {currentPage} / {totalPages}
        </div>
      )}

      {/* Điều khiển phân trang */}
      <div className="flex items-center gap-1">
        {/* Nút Previous */}
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1 || loading}
          className={`
            flex items-center gap-1 font-medium text-gray-700 bg-white border border-gray-300 rounded-md 
            hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors
            ${sizes.button}
          `}
        >
          <ChevronLeft className={sizes.icon} />
          Trước
        </button>

        {/* Số trang */}
        <div className="flex items-center gap-1">
          {visiblePages.map((page, index) => (
            <React.Fragment key={index}>
              {page === '...' ? (
                <span className={`px-2 py-1 text-gray-500 ${sizes.info}`}>...</span>
              ) : (
                <button
                  onClick={() => handlePageChange(page as number)}
                  disabled={loading}
                  className={`
                    font-medium rounded-md transition-colors
                    ${sizes.button}
                    ${
                      currentPage === page
                        ? 'bg-[#C9A860] text-white shadow-sm'
                        : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                    }
                    ${loading ? 'opacity-50 cursor-not-allowed' : ''}
                  `}
                >
                  {page}
                </button>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Nút Next */}
        <button
          onClick={handleNext}
          disabled={currentPage === totalPages || loading}
          className={`
            flex items-center gap-1 font-medium text-gray-700 bg-white border border-gray-300 rounded-md 
            hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors
            ${sizes.button}
          `}
        >
          Sau
          <ChevronRight className={sizes.icon} />
        </button>
      </div>
    </div>
  );
}
