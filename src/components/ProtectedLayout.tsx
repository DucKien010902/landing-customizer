'use client';

import { usePathname } from 'next/navigation';
import AuthGuard from './AuthGuard';
import PersistentLayout from './PersistentLayout';

interface ProtectedLayoutProps {
  children: React.ReactNode;
}

export default function ProtectedLayout({ children }: ProtectedLayoutProps) {
  const pathname = usePathname();

  // Routes that don't need the persistent layout
  const noLayoutRoutes = [
    '/login',
    '/register',
    '/forgot-password'
  ];

  // Admin routes that require admin access
  const adminRoutes = [
    '/admin',
    '/admin/templates',
    '/admin/templates/create'
  ];

  // Check if current route needs layout
  const needsLayout = !noLayoutRoutes.some(route => pathname.startsWith(route));
  
  // Check if current route requires admin
  const requiresAdmin = adminRoutes.some(route => pathname.startsWith(route)) || 
                       pathname.includes('/admin/');

  // Public routes that don't require authentication
  const publicRoutes = [
    '/',
    '/about', 
    '/contact',
    '/login',
    '/register',
    '/forgot-password'
  ];

  const isPublicRoute = publicRoutes.includes(pathname);

  return (
    <AuthGuard 
      requireAuth={!isPublicRoute}
      requireAdmin={requiresAdmin}
    >
      {needsLayout ? (
        <PersistentLayout>
          {children}
        </PersistentLayout>
      ) : (
        children
      )}
    </AuthGuard>
  );
}
