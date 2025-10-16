import React from 'react';

interface ContentWrapperProps {
  children: React.ReactNode;
}

export default function ContentWrapper({ children }: ContentWrapperProps) {
  return (
    <div className="max-w-7xl mx-auto">
      {children}
    </div>
  );
}
