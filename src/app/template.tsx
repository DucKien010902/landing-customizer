'use client';

import { useEffect, useState } from 'react';

export default function Template({ children }: { children: React.ReactNode }) {
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    // Only show loading on initial app load
    const hasLoaded = sessionStorage.getItem('appLoaded');
    
    if (!hasLoaded) {
      const timer = setTimeout(() => {
        setIsInitialLoad(false);
        sessionStorage.setItem('appLoaded', 'true');
      }, 500);

      return () => clearTimeout(timer);
    } else {
      setIsInitialLoad(false);
    }
  }, []);

  if (isInitialLoad) {
    return (
      <div className="page-loading">
        <div className="flex flex-col items-center space-y-4">
          <div className="loading-spinner"></div>
          <p className="text-[#C9A860] text-sm font-medium">Khởi tạo ứng dụng...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ animation: 'fadeIn 0.3s ease-in-out' }}>
      {children}
    </div>
  );
}
