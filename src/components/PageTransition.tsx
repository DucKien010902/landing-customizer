'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);
  const [displayChildren, setDisplayChildren] = useState(children);

  useEffect(() => {
    setIsLoading(true);
    
    // Small delay to show loading state
    const timer = setTimeout(() => {
      setDisplayChildren(children);
      setIsLoading(false);
    }, 200);

    return () => clearTimeout(timer);
  }, [pathname, children]);

  if (isLoading) {
    return (
      <div className="content-loading">
        <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
          <div className="loading-spinner"></div>
          <p className="text-[#C9A860] text-sm font-medium">Đang tải nội dung...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="content-transition" style={{ animation: 'slideInUp 0.4s ease-out' }}>
      {displayChildren}
    </div>
  );
}
