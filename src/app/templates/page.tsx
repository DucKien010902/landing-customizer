'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ContentWrapper from '@/components/ContentWrapper';

interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  tags: string[];
  isPopular?: boolean;
}

const projectTemplates: Template[] = [
  {
    id: '1',
    name: 'Landing Page Doanh nghiệp',
    description: 'Template hiện đại cho trang chủ doanh nghiệp với thiết kế chuyên nghiệp',
    category: 'Business',
    image: '/template-business.jpg',
    tags: ['Corporate', 'Professional', 'Modern'],
    isPopular: true
  },
  {
    id: '2',
    name: 'Portfolio Cá nhân',
    description: 'Showcase công việc và kỹ năng của bạn với thiết kế sáng tạo',
    category: 'Portfolio',
    image: '/template-portfolio.jpg',
    tags: ['Creative', 'Personal', 'Showcase']
  },
  {
    id: '3',
    name: 'E-commerce Store',
    description: 'Template hoàn chỉnh cho cửa hàng trực tuyến với giỏ hàng và thanh toán',
    category: 'E-commerce',
    image: '/template-ecommerce.jpg',
    tags: ['Shopping', 'Store', 'Payment'],
    isPopular: true
  },
  {
    id: '4',
    name: 'Blog & Magazine',
    description: 'Thiết kế tối ưu cho blog và tạp chí trực tuyến',
    category: 'Blog',
    image: '/template-blog.jpg',
    tags: ['Content', 'News', 'Articles']
  },
  {
    id: '5',
    name: 'Restaurant & Cafe',
    description: 'Template đặc biệt cho nhà hàng và quán cafe với menu trực tuyến',
    category: 'Restaurant',
    image: '/template-restaurant.jpg',
    tags: ['Food', 'Menu', 'Booking']
  },
  {
    id: '6',
    name: 'SaaS Landing',
    description: 'Landing page cho sản phẩm SaaS với pricing và features',
    category: 'SaaS',
    image: '/template-saas.jpg',
    tags: ['Software', 'Subscription', 'Features'],
    isPopular: true
  }
];

const categories = ['All', 'Business', 'Portfolio', 'E-commerce', 'Blog', 'Restaurant', 'SaaS'];

export default function TemplatesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();

  const filteredTemplates = projectTemplates.filter(template => {
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory;
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleSelectTemplate = (template: Template) => {
    // Lưu template đã chọn vào localStorage
    localStorage.setItem('selectedTemplate', JSON.stringify(template));
    // Chuyển sang màn custom
    router.push('/custom');
  };

  return (
    <ContentWrapper>
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Chọn Template Landing Page
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Khám phá bộ sưu tập template đa dạng để tạo ra website hoàn hảo cho dự án của bạn
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Tìm kiếm template..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === category
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                  }`}
              >
                {category === 'All' ? 'Tất cả' : category}
              </button>
            ))}
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer group"
            >
              <div className="relative">
                <div className="w-full h-48 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-t-lg flex items-center justify-center">
                  <div className="text-white text-6xl opacity-20">
                    📄
                  </div>
                </div>
                {template.isPopular && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                    Phổ biến
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                  {template.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {template.description}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {template.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                    {template.category}
                  </span>
                  <button 
                    onClick={() => handleSelectTemplate(template)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Chọn Template
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Không tìm thấy template
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Thử thay đổi từ khóa tìm kiếm hoặc danh mục
            </p>
          </div>
        )}
      </div>
    </ContentWrapper>
  );
}
