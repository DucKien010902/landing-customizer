'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ContentWrapper from '@/components/ContentWrapper';
import { useRole } from '../../hooks/useRole';
import { Building2, Award, Users, TrendingUp, Mail, Phone, MapPin, ChevronRight, Star, Sparkles, Settings, BarChart3, FileText, Layout } from 'lucide-react';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('vision');
  const router = useRouter();
  const { isAdmin } = useRole();

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn');
    if (!loggedIn) {
      router.push('/login');
    } else {
      setIsLoggedIn(true);
    }
  }, [router]);

  const features = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Uy tín hàng đầu",
      desc: "Đối tác tin cậy với hơn 10 năm kinh nghiệm"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Đội ngũ chuyên nghiệp",
      desc: "Tư vấn tận tâm, chuyên môn cao"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Giá trị bền vững",
      desc: "Đầu tư thông minh, lợi nhuận tối ưu"
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Dự án đa dạng",
      desc: "Danh mục bất động sản phong phú"
    }
  ];

  const stats = [
    { number: "500+", label: "Khách hàng tin tưởng" },
    { number: "100+", label: "Dự án thành công" },
    { number: "98%", label: "Khách hàng hài lòng" },
    { number: "10+", label: "Năm kinh nghiệm" }
  ];

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C9A860]"></div>
      </div>
    );
  }

  return (
    <ContentWrapper>
      <div className="bg-white min-h-screen">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-white">
          {/* Decorative Background */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 left-10 w-72 h-72 bg-[#C9A860] rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#C9A860] rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 text-center">
            {/* Logo Section */}
            <div className="mb-8 flex justify-center">
              <div className="relative group">
                <div className="absolute inset-0 bg-[#C9A860] opacity-20 blur-2xl rounded-full group-hover:opacity-30 transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-[#C9A860] to-[#E5D4A6] w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl hover:scale-105 transition-transform duration-300">
                  <Building2 className="w-10 h-10 text-[#1A3F47]" />
                </div>
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
              <span className="bg-gradient-to-r from-[#1A3F47] via-[#C9A860] to-[#1A3F47] bg-clip-text text-transparent">
                NAM SƠN LAND
              </span>
            </h1>
            
            <p className="text-[#C9A860] text-lg md:text-xl font-light tracking-widest uppercase mb-6">
              A Happy Approach to Real Estate Sales
            </p>

            <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto mb-10 leading-relaxed">
              Đối tác tin cậy trong hành trình đầu tư bất động sản của bạn. 
              Chúng tôi kiến tạo giá trị bền vững và trao gửi niềm tin qua từng giao dịch.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button className="group px-8 py-3 bg-gradient-to-r from-[#C9A860] to-[#E5D4A6] text-[#1A3F47] font-bold rounded-full hover:shadow-2xl hover:shadow-[#C9A860]/50 transition-all duration-300 flex items-center gap-2">
                Khám phá dự án
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-3 border-2 border-[#C9A860] text-[#C9A860] font-semibold rounded-full hover:bg-[#C9A860] hover:text-[#1A3F47] transition-all duration-300">
                Liên hệ tư vấn
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center p-4 bg-white/80 rounded-xl backdrop-blur-sm border border-gray-200 hover:border-[#C9A860]/50 hover:shadow-lg transition-all">
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#C9A860] to-[#E5D4A6] bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 text-xs uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Admin Home Section - Only for Admin */}
        {isAdmin && (
          <section className="py-16 px-6 bg-gradient-to-r from-red-50 to-red-100 border-y-4 border-red-200">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-full mb-4">
                  <Settings className="w-4 h-4" />
                  <span className="text-sm font-bold uppercase tracking-wider">Admin Home</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-red-700 mb-4">
                  Bảng điều khiển quản trị
                </h2>
                <p className="text-red-600 max-w-2xl mx-auto">
                  Quản lý hệ thống, templates và sections dành riêng cho admin
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div 
                  onClick={() => router.push('/admin')}
                  className="group p-6 bg-white rounded-2xl border-2 border-red-200 hover:border-red-400 transition-all duration-300 hover:shadow-xl hover:shadow-red-200 hover:-translate-y-2 cursor-pointer"
                >
                  <div className="text-red-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Settings className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-red-700 mb-2">Admin Panel</h3>
                  <p className="text-red-600 text-sm leading-relaxed">Truy cập bảng điều khiển admin chính</p>
                </div>

                <div 
                  onClick={() => router.push('/admin/templates')}
                  className="group p-6 bg-white rounded-2xl border-2 border-red-200 hover:border-red-400 transition-all duration-300 hover:shadow-xl hover:shadow-red-200 hover:-translate-y-2 cursor-pointer"
                >
                  <div className="text-red-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                    <FileText className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-red-700 mb-2">Templates</h3>
                  <p className="text-red-600 text-sm leading-relaxed">Quản lý các mẫu landing page</p>
                </div>

                <div 
                  onClick={() => router.push('/sections')}
                  className="group p-6 bg-white rounded-2xl border-2 border-red-200 hover:border-red-400 transition-all duration-300 hover:shadow-xl hover:shadow-red-200 hover:-translate-y-2 cursor-pointer"
                >
                  <div className="text-red-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Layout className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-red-700 mb-2">Sections</h3>
                  <p className="text-red-600 text-sm leading-relaxed">Quản lý section templates</p>
                </div>

                <div 
                  onClick={() => router.push('/admin/landing-pages')}
                  className="group p-6 bg-white rounded-2xl border-2 border-red-200 hover:border-red-400 transition-all duration-300 hover:shadow-xl hover:shadow-red-200 hover:-translate-y-2 cursor-pointer"
                >
                  <div className="text-red-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                    <BarChart3 className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-red-700 mb-2">Analytics</h3>
                  <p className="text-red-600 text-sm leading-relaxed">Xem thống kê và báo cáo</p>
                </div>
              </div>

              <div className="mt-8 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg">
                  <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
                  <span className="text-sm font-medium">Bạn đang trong chế độ Admin</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Features Section */}
        <section className="py-16 px-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#C9A860]/10 rounded-full mb-4">
                <Sparkles className="w-4 h-4 text-[#C9A860]" />
                <span className="text-[#C9A860] text-sm font-semibold uppercase tracking-wider">Ưu điểm nổi bật</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A3F47] mb-4">
                Vì sao chọn <span className="text-[#C9A860]">Nam Sơn Land</span>?
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#C9A860] to-transparent mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, idx) => (
                <div 
                  key={idx}
                  className="group p-6 bg-white rounded-2xl border border-gray-200 hover:border-[#C9A860] transition-all duration-300 hover:shadow-xl hover:shadow-[#C9A860]/20 hover:-translate-y-2"
                >
                  <div className="text-[#C9A860] mb-4 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold text-[#1A3F47] mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section with Tabs */}
        <section className="py-16 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A3F47] mb-4">
                Về <span className="text-[#C9A860]">chúng tôi</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#C9A860] to-transparent mx-auto"></div>
            </div>

            {/* Tabs */}
            <div className="flex justify-center gap-3 mb-10 flex-wrap">
              {['vision', 'mission', 'values'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 text-sm ${
                    activeTab === tab
                      ? 'bg-gradient-to-r from-[#C9A860] to-[#E5D4A6] text-white shadow-lg shadow-[#C9A860]/30'
                      : 'bg-gray-100 text-gray-600 hover:text-[#C9A860] border border-gray-200 hover:border-[#C9A860]/40'
                  }`}
                >
                  {tab === 'vision' && 'Tầm nhìn'}
                  {tab === 'mission' && 'Sứ mệnh'}
                  {tab === 'values' && 'Giá trị'}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 md:p-10 border border-gray-200 shadow-xl">
              {activeTab === 'vision' && (
                <div className="text-center">
                  <h3 className="text-2xl md:text-3xl font-bold text-[#C9A860] mb-4">Tầm nhìn</h3>
                  <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
                    Trở thành đơn vị phân phối bất động sản hàng đầu Việt Nam, được khách hàng tin tưởng 
                    và đối tác trân trọng. Chúng tôi hướng tới việc kiến tạo không gian sống lý tưởng cho 
                    hàng triệu gia đình Việt.
                  </p>
                </div>
              )}
              {activeTab === 'mission' && (
                <div className="text-center">
                  <h3 className="text-2xl md:text-3xl font-bold text-[#C9A860] mb-4">Sứ mệnh</h3>
                  <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
                    Cung cấp dịch vụ tư vấn bất động sản chuyên nghiệp, minh bạch và tận tâm. 
                    Đồng hành cùng khách hàng trong từng bước đi để tìm kiếm và sở hữu 
                    tài sản có giá trị thực sự.
                  </p>
                </div>
              )}
              {activeTab === 'values' && (
                <div className="text-center">
                  <h3 className="text-2xl md:text-3xl font-bold text-[#C9A860] mb-4">Giá trị cốt lõi</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-6">
                    <div className="p-6 bg-white rounded-xl border border-gray-200 hover:border-[#C9A860]/50 hover:shadow-lg transition-all">
                      <Star className="w-8 h-8 text-[#C9A860] mx-auto mb-3" />
                      <h4 className="text-lg font-bold text-[#1A3F47] mb-2">Uy tín</h4>
                      <p className="text-gray-600 text-sm">Minh bạch trong từng giao dịch</p>
                    </div>
                    <div className="p-6 bg-white rounded-xl border border-gray-200 hover:border-[#C9A860]/50 hover:shadow-lg transition-all">
                      <Star className="w-8 h-8 text-[#C9A860] mx-auto mb-3" />
                      <h4 className="text-lg font-bold text-[#1A3F47] mb-2">Chuyên nghiệp</h4>
                      <p className="text-gray-600 text-sm">Đội ngũ giàu kinh nghiệm</p>
                    </div>
                    <div className="p-6 bg-white rounded-xl border border-gray-200 hover:border-[#C9A860]/50 hover:shadow-lg transition-all">
                      <Star className="w-8 h-8 text-[#C9A860] mx-auto mb-3" />
                      <h4 className="text-lg font-bold text-[#1A3F47] mb-2">Tận tâm</h4>
                      <p className="text-gray-600 text-sm">Đặt lợi ích khách hàng lên hàng đầu</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 px-6 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A3F47] mb-4">
                Liên hệ <span className="text-[#C9A860]">với chúng tôi</span>
              </h2>
              <p className="text-gray-600 text-base">Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="text-center p-6 bg-white rounded-2xl border border-gray-200 hover:border-[#C9A860] hover:shadow-lg transition-all duration-300 group">
                <div className="inline-block p-4 bg-[#C9A860]/10 rounded-full mb-4 group-hover:bg-[#C9A860]/20 transition-colors">
                  <MapPin className="w-8 h-8 text-[#C9A860]" />
                </div>
                <h3 className="text-lg font-bold text-[#1A3F47] mb-3">Địa chỉ</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Tầng 2, CT3, Khu ĐTM Nghĩa Đô<br />
                  Phường Cổ Nhuế 1, Quận Bắc Từ Liêm<br />
                  Hà Nội, Việt Nam
                </p>
              </div>

              <div className="text-center p-6 bg-white rounded-2xl border border-gray-200 hover:border-[#C9A860] hover:shadow-lg transition-all duration-300 group">
                <div className="inline-block p-4 bg-[#C9A860]/10 rounded-full mb-4 group-hover:bg-[#C9A860]/20 transition-colors">
                  <Mail className="w-8 h-8 text-[#C9A860]" />
                </div>
                <h3 className="text-lg font-bold text-[#1A3F47] mb-3">Email</h3>
                <a href="mailto:namsonland22@gmail.com" className="text-[#C9A860] hover:underline text-sm md:text-base break-all">
                  namsonland22@gmail.com
                </a>
              </div>

              <div className="text-center p-6 bg-white rounded-2xl border border-gray-200 hover:border-[#C9A860] hover:shadow-lg transition-all duration-300 group">
                <div className="inline-block p-4 bg-[#C9A860]/10 rounded-full mb-4 group-hover:bg-[#C9A860]/20 transition-colors">
                  <Phone className="w-8 h-8 text-[#C9A860]" />
                </div>
                <h3 className="text-lg font-bold text-[#1A3F47] mb-3">Hotline</h3>
                <a href="tel:+84xxxxxxxxx" className="text-[#C9A860] hover:underline text-base">
                  +84 xxx xxx xxx
                </a>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center">
              <button className="px-10 py-3.5 bg-gradient-to-r from-[#C9A860] to-[#E5D4A6] text-white text-base font-bold rounded-full hover:shadow-2xl hover:shadow-[#C9A860]/50 transition-all duration-300 hover:scale-105">
                Đặt lịch tư vấn ngay
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 py-6">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-gray-600 text-sm">
              © 2025 <span className="text-[#C9A860] font-semibold">Nam Sơn Land</span>. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs mt-2">
              A Happy Approach to Real Estate Sales
            </p>
          </div>
        </footer>
      </div>
    </ContentWrapper>
  );
}