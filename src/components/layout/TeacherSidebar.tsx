"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  MessageSquare,
  Settings 
} from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"

const sidebarItems = [
  {
    title: "Dashboard",
    href: "/teacher-dashboard/teacher",
    icon: LayoutDashboard,
  },
  {
    title: "Students",
    href: "/teacher-dashboard/students",
    icon: Users,
  },
  {
    title: "Reports",
    href: "/teacher-dashboard/reports",
    icon: FileText,
  },
  {
    title: "Inquiries",
    href: "/teacher-dashboard/inquiries",
    icon: MessageSquare,
  },
]

export function TeacherSidebar() {
  const pathname = usePathname()

  return (
    <div className="hidden lg:flex h-full w-[80px] flex-col bg-white border-r border-[#E5E5E5] shadow-soft">
      {/* Logo */}
      <div className="flex items-center justify-center h-16 border-b border-[#E5E5E5] py-4">
        <Link href="/teacher-dashboard/teacher">
          <div className="relative w-10 h-10">
            <Image 
              src="/astra-logo.svg" 
              alt="ASTAR Logo" 
              fill 
              className="object-contain"
              priority
            />
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col items-center py-6 space-y-6">
        {sidebarItems.map((item) => {
          const isActive = pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all duration-200",
                isActive
                  ? "bg-[#6B2D5C] text-white"
                  : "text-[#6B6B6B] hover:bg-[#F5F3F0] hover:text-[#2D2D2D]"
              )}
              title={item.title}
            >
              <item.icon className="h-6 w-6" />
            </Link>
          )
        })}
      </nav>

      {/* Settings */}
      <div className="p-4 flex justify-center">
        <Link
          href="/settings"
          className="flex items-center justify-center w-12 h-12 rounded-xl text-[#6B6B6B] hover:bg-[#F5F3F0] hover:text-[#2D2D2D] transition-colors"
          title="Settings"
        >
          <Settings className="h-6 w-6" />
        </Link>
      </div>
    </div>
  )
}