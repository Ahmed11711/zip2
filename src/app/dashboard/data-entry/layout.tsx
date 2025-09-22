import React from 'react';
import DataEntryTopNav from '@/components/ui/DataEntryTopNav';
import SiteFooter from '@/components/ui/SiteFooter';

export default function DataEntryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <DataEntryTopNav />
      
      <main className="container mx-auto px-4 py-6">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}