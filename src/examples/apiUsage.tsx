'use client';

import React, { useEffect, useState } from 'react';
import { landingAPI, authAPI, LandingPageData } from '@/lib/api';
import { useApi, useMutation } from '@/hooks/useApi';

// Example component showing how to use the API
export default function ApiUsageExample() {
  // Using the useApi hook for fetching data
  const {
    data: landingPages,
    loading: loadingPages,
    error: pagesError,
    execute: fetchPages,
  } = useApi(() => landingAPI.getLandingPages());

  // Using useMutation for creating/updating data
  const {
    data: createdPage,
    loading: creating,
    error: createError,
    mutate: createPage,
  } = useMutation((pageData: Omit<LandingPageData, 'id' | 'createdAt' | 'updatedAt'>) =>
    landingAPI.createLandingPage(pageData)
  );

  // Example of direct API usage without hooks
  const [directApiData, setDirectApiData] = useState<LandingPageData | null>(null);
  const [directApiLoading, setDirectApiLoading] = useState(false);

  useEffect(() => {
    // Fetch landing pages on component mount
    fetchPages();
  }, [fetchPages]);

  // Example of direct API call
  const handleDirectApiCall = async () => {
    setDirectApiLoading(true);
    try {
      const response = await landingAPI.getLandingPage('some-id');
      if (response.success && response.data) {
        setDirectApiData(response.data);
      } else {
        console.error('API Error:', response.error);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setDirectApiLoading(false);
    }
  };

  // Example of creating a new landing page
  const handleCreatePage = async () => {
    const newPageData: Omit<LandingPageData, 'id' | 'createdAt' | 'updatedAt'> = {
      title: 'New Landing Page',
      description: 'A beautiful landing page',
      heroSection: {
        title: 'Welcome to Our Service',
        subtitle: 'The best solution for your needs',
        ctaButton: {
          text: 'Get Started',
          link: '/signup',
        },
      },
      sections: [
        {
          id: 'section-1',
          type: 'text',
          content: {
            title: 'About Us',
            text: 'We provide amazing services...',
          },
          order: 1,
        },
      ],
      theme: {
        primaryColor: '#3b82f6',
        secondaryColor: '#1e40af',
        fontFamily: 'Inter',
      },
    };

    await createPage(newPageData);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">API Usage Examples</h1>

      {/* Landing Pages List */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Landing Pages (using useApi hook)</h2>
        
        {loadingPages && <p>Loading pages...</p>}
        {pagesError && <p className="text-red-500">Error: {pagesError}</p>}
        
        {landingPages && Array.isArray(landingPages) && (
          <div className="grid gap-4">
            {landingPages.map((page: LandingPageData) => (
              <div key={page.id} className="border p-4 rounded-lg">
                <h3 className="font-semibold">{page.title}</h3>
                <p className="text-gray-600">{page.description}</p>
              </div>
            ))}
          </div>
        )}
        
        <button
          onClick={fetchPages}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          disabled={loadingPages}
        >
          Refresh Pages
        </button>
      </section>

      {/* Create New Page */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Create Page (using useMutation hook)</h2>
        
        {creating && <p>Creating page...</p>}
        {createError && <p className="text-red-500">Error: {createError}</p>}
        {createdPage && (
          <p className="text-green-500">Page created successfully: {(createdPage as LandingPageData).title}</p>
        )}
        
        <button
          onClick={handleCreatePage}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          disabled={creating}
        >
          Create New Page
        </button>
      </section>

      {/* Direct API Call */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Direct API Call</h2>
        
        {directApiLoading && <p>Loading...</p>}
        {directApiData && (
          <div className="border p-4 rounded-lg">
            <h3 className="font-semibold">{directApiData.title}</h3>
            <p className="text-gray-600">{directApiData.description}</p>
          </div>
        )}
        
        <button
          onClick={handleDirectApiCall}
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
          disabled={directApiLoading}
        >
          Fetch Single Page
        </button>
      </section>

      {/* API Configuration Info */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">API Configuration</h2>
        <div className="bg-gray-100 p-4 rounded-lg">
          <p><strong>API Base URL:</strong> {process.env.NEXT_PUBLIC_API_URL}</p>
          <p><strong>Environment:</strong> {process.env.NODE_ENV}</p>
          <p><strong>Port:</strong> {process.env.PORT || '3000'}</p>
        </div>
      </section>
    </div>
  );
}
