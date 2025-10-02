import { Metadata } from 'next';
import { Sidebar } from "@/components/layout/Sidebar";
import { TopNavigation } from "@/components/layout/StudentNavigation";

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
    <div className="min-h-screen bg-background">
      <TopNavigation />
      <div className="flex h-[calc(100vh-73px)]">
        <Sidebar />
        <main className="flex-1 overflow-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}