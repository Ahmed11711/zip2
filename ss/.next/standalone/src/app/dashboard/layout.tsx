import { Metadata } from 'next';
import DashboardNav from '@/components/ui/DashboardNav';
import SiteFooter from '@/components/ui/SiteFooter';

// Export metadata for better SEO
export const metadata: Metadata = {
  title: 'Astra | Dashboard',
  description: 'Manage your exams, grades, and learning materials',
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardNav />
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}