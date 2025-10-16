# Persistent Layout Structure - Cấu trúc Layout Bền vững

## Tổng quan
Đã tái cấu trúc hoàn toàn ứng dụng để Header và Sidebar **KHÔNG BAO GIỜ BỊ RELOAD**, chỉ có phần content bên trong được thay đổi khi navigate.

## Cấu trúc mới

### 1. Root Layout (`src/app/layout.tsx`)
```tsx
<AuthProvider>
  <PersistentLayout>
    {children} // Chỉ phần này thay đổi
  </PersistentLayout>
</AuthProvider>
```

### 2. PersistentLayout (`src/components/PersistentLayout.tsx`)
**Chức năng:**
- Chứa Header và Sidebar cố định
- Wrap PageTransition cho content area
- Điều khiển hiển thị layout (ẩn cho login page)
- Quản lý sidebar state persistent

**Cấu trúc:**
```tsx
<div className="layout-container">
  <Header />  // PERSISTENT - không reload
  <div className="flex">
    <Sidebar />  // PERSISTENT - không reload
    <main>
      <PageTransition>
        {children}  // CHỈ PHẦN NÀY RELOAD
      </PageTransition>
    </main>
  </div>
</div>
```

### 3. ContentWrapper (`src/components/ContentWrapper.tsx`)
**Mục đích:** Thay thế AdminLayout trong các page components
**Chức năng:** Chỉ wrap content với max-width, không có layout logic

### 4. PageTransition (`src/components/PageTransition.tsx`)
**Chức năng:**
- Theo dõi pathname changes
- Hiển thị loading state cho content area
- Slide-in animation cho content mới

## Thay đổi trong Pages

### Trước (AdminLayout):
```tsx
// home/page.tsx
import AdminLayout from '@/components/AdminLayout';

export default function Home() {
  return (
    <AdminLayout>  // Toàn bộ layout reload
      <div>Content</div>
    </AdminLayout>
  );
}
```

### Sau (ContentWrapper):
```tsx
// home/page.tsx
import ContentWrapper from '@/components/ContentWrapper';

export default function Home() {
  return (
    <ContentWrapper>  // Chỉ wrap content
      <div>Content</div>
    </ContentWrapper>
  );
}
```

## Pages đã cập nhật:
- ✅ `src/app/home/page.tsx`
- ✅ `src/app/templates/page.tsx`
- ✅ `src/app/landing-pages/page.tsx`
- ✅ `src/app/permissions/page.tsx`

## Routing Logic

### Login/Root Pages:
```tsx
// PersistentLayout.tsx
if (pathname === '/login' || pathname === '/') {
  return <>{children}</>; // Không hiển thị layout
}
```

### Authenticated Pages:
```tsx
// Tất cả pages khác
return (
  <div className="persistent-layout">
    <Header />     // Luôn hiển thị
    <Sidebar />    // Luôn hiển thị
    <main>
      <PageTransition>
        {children} // Chỉ phần này thay đổi
      </PageTransition>
    </main>
  </div>
);
```

## Navigation Flow

### 1. User Click Menu Item:
1. **Sidebar Link** → Next.js router
2. **Header/Sidebar** → Giữ nguyên 100%
3. **Content Area** → Hiển thị loading
4. **New Content** → Slide in animation
5. **URL** → Cập nhật

### 2. Page Load Sequence:
```
Click Menu → URL Change → PageTransition Loading → Content Load → Slide In
    ↑                                                                    ↓
Header/Sidebar KHÔNG THAY ĐỔI ←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←
```

## Lợi ích

### ✅ Performance
- **Header/Sidebar không reload** → Faster navigation
- **State preservation** → Sidebar collapse state giữ nguyên
- **Reduced DOM manipulation** → Chỉ content area thay đổi

### ✅ User Experience
- **No layout flash** → Header/menu luôn ổn định
- **Smooth transitions** → Chỉ content có animation
- **Consistent navigation** → Menu luôn accessible

### ✅ Development
- **Cleaner code** → Tách biệt layout và content logic
- **Easier maintenance** → Layout logic tập trung
- **Better testing** → Test content riêng biệt

## CSS Classes Quan trọng

### Content Loading:
```css
.content-loading {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  backdrop-filter: blur(10px);
}
```

### Content Transition:
```css
.content-transition {
  animation: slideInUp 0.4s ease-out;
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

## Testing Checklist

### ✅ Navigation Tests:
- [ ] Click sidebar menu → Content thay đổi, header/sidebar giữ nguyên
- [ ] Refresh page → Layout load đúng
- [ ] Login/logout → Layout hiển thị/ẩn đúng
- [ ] Mobile responsive → Sidebar toggle hoạt động

### ✅ Animation Tests:
- [ ] Content slide-in smooth
- [ ] Loading state hiển thị đúng thời gian
- [ ] No layout shift during transition

### ✅ State Tests:
- [ ] Sidebar collapse state persistent
- [ ] User data trong header giữ nguyên
- [ ] Navigation active state đúng

## Troubleshooting

### Vấn đề: Header/Sidebar vẫn reload
**Nguyên nhân:** Component vẫn dùng AdminLayout
**Giải pháp:** Thay thế bằng ContentWrapper

### Vấn đề: Layout không hiển thị
**Nguyên nhân:** PersistentLayout logic ẩn layout
**Giải pháp:** Check pathname conditions

### Vấn đề: Animation không smooth
**Nguyên nhân:** CSS conflicts
**Giải pháp:** Check slideInUp animation và content-transition class

## Performance Metrics

### Before (AdminLayout):
- **Full page reload** cho mọi navigation
- **Header/Sidebar re-render** mỗi lần
- **State loss** khi navigate

### After (PersistentLayout):
- **Content-only reload** cho navigation
- **Header/Sidebar persistent** không re-render
- **State preservation** across navigation

## Next Steps

1. **Monitor performance** với React DevTools
2. **Add error boundaries** cho content area
3. **Implement loading skeletons** cho specific content types
4. **Add transition animations** giữa different content types
