'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export function usePageTransition() {
  const pathname = usePathname();
  const [isNavigating, setIsNavigating] = useState(false);
  const [previousPath, setPreviousPath] = useState<string | null>(null);

  useEffect(() => {
    if (previousPath && previousPath !== pathname) {
      setIsNavigating(true);
      
      // Reset navigation state after transition
      const timer = setTimeout(() => {
        setIsNavigating(false);
      }, 400); // Match animation duration

      return () => clearTimeout(timer);
    }
    
    setPreviousPath(pathname);
  }, [pathname, previousPath]);

  return {
    isNavigating,
    currentPath: pathname,
    previousPath
  };
}
