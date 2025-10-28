'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ContentWrapper from '@/components/ContentWrapper';
import DeleteConfirmModal from '@/components/DeleteConfirmModal';
import { landingAPI } from '@/lib/api';
import { Search, Filter, Star, Eye, Edit, Plus, ExternalLink, Trash2 } from 'lucide-react';

interface LandingPage {
  _id: string;
  name: string;
  slug: string;
  sections: Array<{
    section: {
      _id: string;
      type: string;
      title: string;
      templateCode: string;
      sourceType: string;
      order: number;
      data: any[];
    };
    order: number;
    _id: string;
  }>;
  createdAt: string;
  updatedAt: string;
}

export default function TemplatesPage() {
  const [landingPages, setLandingPages] = useState<LandingPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [pageToDelete, setPageToDelete] = useState<LandingPage | null>(null);
  const router = useRouter();

  // Fetch landing pages from API
  useEffect(() => {
    const fetchLandingPages = async () => {
      try {
        setLoading(true);
        const response = await landingAPI.getLandingPages();
        if (response.success && response.data) {
          // API trả về LandingPageData[], cần map sang LandingPage[]
          console.log("response.data", response.data)
          let data = (response.data as any).data.landingPages
          const mappedPages: LandingPage[] = data.map((item: any) => ({
            _id: item._id || item.id,
            name: item.name || item.title,
            slug: item.slug,
            sections: item.sections || [],
            createdAt: item.createdAt,
            updatedAt: item.updatedAt
          }));
          setLandingPages(mappedPages);
        }
      } catch (error) {
        console.error('Error fetching landing pages:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLandingPages();
  }, []);

  const filteredPages = landingPages.filter(page => {
    return page.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      page.slug.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleViewPage = (page: LandingPage) => {
    // Mở trang landing page trong tab mới với https://
    const url = page.slug.startsWith('http') ? page.slug : `https://${page.slug}`;
    window.open(url, '_blank');
  };

  const handleEditPage = (page: LandingPage) => {
    // Chuyển sang trang edit
    router.push(`/landing-pages/${page._id}/edit`);
  };

  const handleCreateNew = () => {
    // Chuyển sang trang tạo mới
    router.push('/landing-pages/create');
  };

  const handleDeletePage = (page: LandingPage) => {
    setPageToDelete(page);
    setShowDeleteModal(true);
  };

  const confirmDeletePage = async () => {
    if (!pageToDelete) return;

    try {
      const response = await landingAPI.deleteLandingPage(pageToDelete._id);

      if (response.success) {
        alert('Xóa landing page thành công!');
        // Reload danh sách
        const updatedPages = landingPages.filter(p => p._id !== pageToDelete._id);
        setLandingPages(updatedPages);
      } else {
        alert('Có lỗi xảy ra: ' + (response.message || 'Unknown error'));
      }
    } catch (error) {
      console.error('Error deleting landing page:', error);
      alert('Có lỗi xảy ra khi xóa landing page');
    }
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setPageToDelete(null);
  };

  return (
    <ContentWrapper>
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Danh sách Landing Pages
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Quản lý và chỉnh sửa các landing page của bạn
            </p>
          </div>
          <button
            onClick={handleCreateNew}
            className="flex items-center gap-2 bg-[#C9A860] hover:bg-[#B8975A] text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <Plus className="w-5 h-5" />
            Tạo mới
          </button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên hoặc slug..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#C9A860] focus:border-[#C9A860] dark:bg-gray-700 dark:text-white"
            />
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#C9A860]"></div>
          </div>
        )}

        {/* Landing Pages Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPages.map((page) => (
              <div
                key={page._id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {page.name}
                      </h3>
                      <div className="flex items-center gap-2 text-sm">
                        <ExternalLink className="w-4 h-4 text-gray-400" />
                        <button
                          onClick={() => handleViewPage(page)}
                          className="font-mono text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                        >
                          {page.slug}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <p>Sections: {page.sections.length}</p>
                    <p>Tạo: {new Date(page.createdAt).toLocaleDateString('vi-VN')}</p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleViewPage(page)}
                      className="flex items-center gap-1 px-3 py-1.5 text-sm bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      Xem
                    </button>
                    <button
                      onClick={() => handleEditPage(page)}
                      className="flex items-center gap-1 px-3 py-1.5 text-sm bg-[#C9A860] text-white rounded-md hover:bg-[#B8975A] transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDeletePage(page)}
                      className="flex items-center gap-1 px-3 py-1.5 text-sm bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredPages.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📄</div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              {landingPages.length === 0 ? 'Chưa có landing page nào' : 'Không tìm thấy kết quả'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {landingPages.length === 0
                ? 'Tạo landing page đầu tiên của bạn'
                : 'Thử thay đổi từ khóa tìm kiếm'
              }
            </p>
            {landingPages.length === 0 && (
              <button
                onClick={handleCreateNew}
                className="inline-flex items-center gap-2 bg-[#C9A860] hover:bg-[#B8975A] text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                <Plus className="w-5 h-5" />
                Tạo landing page mới
              </button>
            )}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={showDeleteModal}
        onClose={closeDeleteModal}
        onConfirm={confirmDeletePage}
        title="Xóa Landing Page"
        message="Bạn có chắc chắn muốn xóa landing page này không?"
        itemName={pageToDelete?.name}
      />
    </ContentWrapper>
  );
}
