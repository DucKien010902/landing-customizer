'use client';

import { useEffect } from 'react';
import { initAuth } from '@/lib/auth';

export default function AuthInitializer({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Initialize auth on app start
    initAuth();
  }, []);

  return <>{children}</>;
}
