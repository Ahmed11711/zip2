import React from 'react';
import Link from 'next/link';

export default function DataEntryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Link 
                href="/dashboard"
                className="text-blue-600 font-medium hover:text-blue-800"
              >
                Dashboard
              </Link>
              <span className="text-gray-400">/</span>
              <Link 
                href="/dashboard/data-entry"
                className="text-blue-600 font-medium hover:text-blue-800"
              >
                Data Entry
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                href="/dashboard/data-entry/exams"
                className="text-gray-600 hover:text-gray-900"
              >
                All Exams
              </Link>
              <Link 
                href="/dashboard/data-entry/templates"
                className="text-gray-600 hover:text-gray-900"
              >
                Templates
              </Link>
              <button className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700">
                Log Out
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="container mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  );
}