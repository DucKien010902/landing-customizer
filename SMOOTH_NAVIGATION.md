# Smooth Navigation - Giải pháp chuyển trang mượt mà

## Tổng quan
Đã triển khai giải pháp tối ưu để chỉ reload phần content bên trong, giữ nguyên header và sidebar không bị reload lại. Tránh giật trang và trắng màn hình khi chuyển đổi giữa các route trong Next.js.

## Các thành phần chính

### 1. CSS Animations (`src/app/globals.css`)

#### Fade In Animation cho Body
```css
body {
  opacity: 0;
  animation: fadeIn 0.3s ease-in-out forwards;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

#### Loading Overlay
```css
.page-loading {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #1A3F47 0%, #0F3840 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}
```

#### Loading Spinner
```css
.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid rgba(201, 168, 96, 0.3);
  border-top: 4px solid #C9A860;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
```

### 2. PageTransition Component (`src/components/PageTransition.tsx`)

**Chức năng:**
- Theo dõi thay đổi pathname
- Hiển thị loading state ngắn (150ms)
- Fade in animation cho content mới

**Sử dụng:**
```tsx
<PageTransition>
  {children}
</PageTransition>
```

### 3. Global Loading (`src/app/loading.tsx`)

**Mục đích:** Loading mặc định cho toàn bộ app khi Next.js đang fetch data hoặc load route mới.

### 4. Template Component (`src/app/template.tsx`)

**Chức năng:**
- Wrap toàn bộ app content
- Ngăn chặn flash of unstyled content
- Smooth transition cho mọi page

### 5. Navigation Improvements

#### Link Components với Prefetch
```tsx
<Link 
  href="/path" 
  prefetch={true}
  className="nav-transition"
>
  Navigation Item
</Link>
```

#### Smooth Transitions
```css
.nav-transition {
  transition: all 0.2s ease-in-out;
}

a, button {
  transition: all 0.2s ease-in-out;
}
```

## Cách hoạt động

### 1. Initial Page Load
1. Body bắt đầu với `opacity: 0`
2. CSS animation `fadeIn` chạy trong 0.3s
3. Page hiển thị mượt mà

### 2. Navigation Between Routes (Chỉ Content Reload)
1. User click navigation link trong sidebar
2. Header và Sidebar **GIỮ NGUYÊN** không reload
3. Chỉ phần content bên trong hiển thị loading state
4. `PageTransition` component fade out → load content mới → slide in
5. Layout bên ngoài hoàn toàn không bị ảnh hưởng

### 3. AdminLayout Navigation
1. Link components có `prefetch={true}` → pre-load pages
2. `PageTransition` component wrap children
3. Pathname thay đổi → loading state 150ms → fade in

## Lợi ích

### ✅ Performance
- **Prefetching**: Pages được load trước khi user click
- **Minimal loading time**: Chỉ 100-150ms loading state
- **CSS animations**: Hardware accelerated, smooth

### ✅ User Experience
- **No white flash**: Luôn có background màu
- **Consistent loading**: Cùng một loading spinner
- **Smooth transitions**: Fade in/out animations
- **Instant feedback**: Loading hiển thị ngay lập tức

### ✅ Simple Implementation
- **Lightweight**: Không cần thư viện phức tạp
- **Easy to maintain**: Code đơn giản, dễ hiểu
- **Flexible**: Có thể customize dễ dàng

## Customization

### Thay đổi Loading Animation
```css
/* Trong globals.css */
.loading-spinner {
  /* Thay đổi size */
  width: 60px;
  height: 60px;
  
  /* Thay đổi màu */
  border-top: 4px solid #your-color;
  
  /* Thay đổi tốc độ */
  animation: spin 0.8s linear infinite;
}
```

### Thay đổi Transition Duration
```css
/* Fade in duration */
@keyframes fadeIn {
  /* Thay đổi timing nếu cần */
}

/* Navigation transition */
.nav-transition {
  transition: all 0.3s ease-in-out; /* Tăng duration */
}
```

### Custom Loading Text
```tsx
// Trong PageTransition.tsx
<p className="text-[#C9A860] text-sm font-medium">
  Custom loading text...
</p>
```

## Best Practices

### 1. Loading Duration
- **Quá ngắn** (< 100ms): User không thấy feedback
- **Quá dài** (> 300ms): Cảm giác chậm
- **Optimal**: 100-200ms cho internal navigation

### 2. Animation Timing
- **Fade in**: 0.3s cho smooth nhưng không chậm
- **Navigation hover**: 0.2s cho responsive feel
- **Layout transitions**: 0.3s cho sidebar, modals

### 3. Prefetch Strategy
- **Internal navigation**: `prefetch={true}`
- **External links**: `prefetch={false}`
- **Conditional prefetch**: Based on user behavior

## Troubleshooting

### 1. Loading không hiển thị
**Nguyên nhân**: CSS không load hoặc component không render
**Giải pháp**: 
- Check `globals.css` được import
- Verify component structure

### 2. Animation bị giật
**Nguyên nhân**: CSS conflicts hoặc heavy operations
**Giải pháp**:
- Use `transform` instead of changing layout properties
- Avoid heavy computations during transitions

### 3. White flash vẫn xuất hiện
**Nguyên nhân**: Body background không được set
**Giải pháp**:
```css
html, body {
  background-color: #1A3F47; /* Fallback color */
}
```

## Performance Monitoring

### Metrics to Track
- **Time to First Paint (FCP)**
- **Largest Contentful Paint (LCP)**
- **Cumulative Layout Shift (CLS)**
- **First Input Delay (FID)**

### Tools
- Chrome DevTools Performance tab
- Lighthouse audits
- Web Vitals extension

## Future Enhancements

### 1. Advanced Transitions
- Slide transitions between pages
- Parallax effects
- Custom animations per route

### 2. Smart Prefetching
- Prefetch based on user hover
- Predictive prefetching
- Bandwidth-aware loading

### 3. Loading States
- Skeleton screens for specific content
- Progressive loading
- Error state handling
