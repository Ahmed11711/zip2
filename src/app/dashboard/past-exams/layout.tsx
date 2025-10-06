import { Metadata } from "next";
import DashboardNav from "@/components/ui/DashboardNav";
import SiteFooter from "@/components/ui/SiteFooter";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export const metadata: Metadata = {
  title: "Data Entry Dashboard | Astar",
  description: "Data Entry Dashboard for Astar",
};

export default function DataEntryDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute requiredRole="data_entry">
      <div className="min-h-screen bg-gray-50">
        <DashboardNav />
        <div className="container mx-auto px-4 py-8">
          {children}
        </div>
        <SiteFooter />
      </div>
    </ProtectedRoute>
  );
}