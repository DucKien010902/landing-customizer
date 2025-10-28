'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '../contexts/AuthContext';

interface AuthGuardProps {
  children: React.ReactNode;
  adminOnly?: boolean;
}

export default function AuthGuard({ 
  children, 
  adminOnly = false 
}: AuthGuardProps) {
  const { isAuthenticated, isAdmin, isLoading } = useAuth() as any;
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isLoading) return;

    // If not authenticated, redirect to login
    if (!isAuthenticated) {
      router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    // If admin access required but not admin, redirect to home
    if (adminOnly && !isAdmin) {
      router.push('/home');
    }
  }, [isAuthenticated, isAdmin, isLoading, pathname, router, adminOnly]);

  // Show loading state while checking auth
  if (isLoading || !isAuthenticated || (adminOnly && !isAdmin)) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return <>{children}</>;
}