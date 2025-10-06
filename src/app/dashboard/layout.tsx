import { Metadata } from 'next';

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
    <>
      {children}
    </>
  );
}