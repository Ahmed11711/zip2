"use client"

import { TeacherSidebar } from "@/components/layout/TeacherSidebar"
import { TeacherNavigation } from "@/components/layout/TeacherNavigation"

export default function TeacherDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-[#F5F3F0]">
      <TeacherSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TeacherNavigation />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}