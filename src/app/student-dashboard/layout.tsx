"use client";

import { usePathname } from "next/navigation";
import { TopNavigation } from "@/components/layout/StudentNavigation";
import ChatSidebar from "@/components/layout/ChatSidebar";
import { Sidebar } from "@/components/layout/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAiChatPage = pathname?.includes("/student-dashboard/ask-ai");

  return (
    <div className="min-h-screen bg-background">
      <div className="flex flex-col md:flex-row h-[calc(100vh-0px)]">
        {/* Responsive sidebar with logo space */}
        <div className="w-full md:w-48 lg:w-52 xl:w-56 md:min-h-screen flex-shrink-0 flex flex-col">
          {/* Logo space */}
          <div className="h-18 flex items-center justify-center bg-[#F7F7F7] p-4">
    <img 
      src="/astra-logo.svg" 
      alt="Astar Logo" 
      className="max-h-12 max-w-32 object-contain"
    />
  </div>
          {/* Sidebar content */}
          <div className="flex-1">
            {isAiChatPage ? <ChatSidebar /> : <Sidebar />}
          </div>
        </div>
        
        {/* Main content area */}
        <main className="flex-1 min-w-0"> 
          <TopNavigation />
          <div className="overflow-auto p-4 lg:p-6 h-[calc(100vh-80px)]">
            <div className="max-w-7xl mx-auto w-full">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}