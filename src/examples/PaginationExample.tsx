'use client';

import React, { useState } from 'react';
import { Pagination } from '../components';

export default function PaginationExample() {
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const totalPages = 10; // Example: 10 pages

  const handlePageChange = (page: number) => {
    setLoading(true);
    console.log(`Changing to page ${page}`);
    
    // Simulate API call
    setTimeout(() => {
      setCurrentPage(page);
      setLoading(false);
    }, 500);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-8">Pagination Component Examples</h1>
      
      {/* Example 1: Default */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4">Default Pagination</h2>
        <div className="bg-white p-6 border border-gray-200 rounded-lg">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            loading={loading}
          />
        </div>
      </div>

      {/* Example 2: Small size */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4">Small Size</h2>
        <div className="bg-white p-6 border border-gray-200 rounded-lg">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            loading={loading}
            size="sm"
          />
        </div>
      </div>

      {/* Example 3: Large size */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4">Large Size</h2>
        <div className="bg-white p-6 border border-gray-200 rounded-lg">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            loading={loading}
            size="lg"
          />
        </div>
      </div>

      {/* Example 4: Without info */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4">Without Page Info</h2>
        <div className="bg-white p-6 border border-gray-200 rounded-lg">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            loading={loading}
            showInfo={false}
          />
        </div>
      </div>

      {/* Example 5: Many pages */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4">Many Pages (50 total)</h2>
        <div className="bg-white p-6 border border-gray-200 rounded-lg">
          <Pagination
            currentPage={currentPage}
            totalPages={50}
            onPageChange={handlePageChange}
            loading={loading}
            maxVisiblePages={7}
          />
        </div>
      </div>

      {/* Current state display */}
      <div className="bg-gray-100 p-4 rounded-lg">
        <h3 className="font-semibold mb-2">Current State:</h3>
        <p>Current Page: {currentPage}</p>
        <p>Loading: {loading ? 'Yes' : 'No'}</p>
      </div>
    </div>
  );
}
