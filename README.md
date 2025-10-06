# Landing Customizer

Ứng dụng web hiện đại để tạo landing page tùy chỉnh với các template đẹp mắt.

## Tính năng

- Template đẹp mắt, responsive
- Hệ thống đăng nhập/đăng xuất
- Trang chủ với menu danh sách template dự án
- Xây dựng với Next.js 15 và React 19
- Styled với Tailwind CSS v4
- Thiết kế mobile-first
- Hỗ trợ dark mode
- Tìm kiếm và lọc template theo danh mục

## Cấu trúc dự án

```
src/
├── app/
│   ├── login/          # Trang đăng nhập
│   ├── home/           # Trang chủ với danh sách template
│   ├── layout.tsx      # Layout chính
│   └── page.tsx        # Trang redirect
├── contexts/
│   └── AuthContext.tsx # Context quản lý authentication
└── ...
```

## Các trang chính

### 1. Trang đăng nhập (`/login`)
- Form đăng nhập với email và mật khẩu
- Ghi nhớ đăng nhập
- Thiết kế hiện đại với gradient background
- Validation và loading state

### 2. Trang chủ (`/home`)
- Danh sách các template dự án
- Tìm kiếm template theo tên, mô tả, tags
- Lọc theo danh mục: Business, Portfolio, E-commerce, Blog, Restaurant, SaaS
- Hiển thị template phổ biến
- Header với thông tin user và nút đăng xuất

## Template có sẵn

1. **Landing Page Doanh nghiệp** - Template cho trang chủ doanh nghiệp
2. **Portfolio Cá nhân** - Showcase công việc và kỹ năng
3. **E-commerce Store** - Cửa hàng trực tuyến hoàn chỉnh
4. **Blog & Magazine** - Thiết kế cho blog và tạp chí
5. **Restaurant & Cafe** - Template cho nhà hàng với menu
6. **SaaS Landing** - Landing page cho sản phẩm SaaS

## Bắt đầu

Cài đặt dependencies:

```bash
npm install
```

Chạy development server:

```bash
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem ứng dụng.

## Hướng dẫn sử dụng

1. **Đăng nhập**: Truy cập `/login` và nhập thông tin đăng nhập
2. **Duyệt template**: Sau khi đăng nhập, bạn sẽ được chuyển đến trang chủ
3. **Tìm kiếm**: Sử dụng ô tìm kiếm để tìm template theo tên
4. **Lọc danh mục**: Click vào các nút danh mục để lọc template
5. **Sử dụng template**: Click nút "Sử dụng" để chọn template

## Công nghệ sử dụng

- **Next.js 15** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Local Storage** - Authentication state

## Deployment

Build ứng dụng:

```bash
npm run build
```

Start production server:

```bash
npm start
