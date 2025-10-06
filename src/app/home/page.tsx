'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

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

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn');
    if (!loggedIn) {
      router.push('/login');
    } else {
      setIsLoggedIn(true);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    router.push('/login');
  };

  const filteredTemplates = projectTemplates.filter(template => {
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory;
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  if (!isLoggedIn) {
    return <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Image
                className="h-8 w-auto dark:invert"
                src="/next.svg"
                alt="Logo"
                width={100}
                height={25}
              />
              <h1 className="ml-4 text-xl font-semibold text-gray-900 dark:text-white">
                Landing Customizer
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Chào mừng bạn!
              </div>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Đăng xuất
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Chọn Template Dự Án
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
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
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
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
                  <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                    Sử dụng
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
      </main>
    </div>
  );
}
