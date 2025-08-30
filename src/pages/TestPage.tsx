import React from 'react';

export default function TestPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Test Page</h1>
      
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Component Testing</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          This page is used for testing various components and features.
        </p>
        
        <div className="space-y-4">
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded">
            <h3 className="font-medium">Test Section 1</h3>
            <p className="text-sm text-gray-500">This is a test section for development purposes.</p>
          </div>
          
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded">
            <h3 className="font-medium">Test Section 2</h3>
            <p className="text-sm text-gray-500">Another test section to verify functionality.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
