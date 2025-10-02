"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  FileText, 
  Heart, 
  Clock, 
  HelpCircle, 
  Settings 
} from "lucide-react"
import { cn } from "@/lib/utils"

const sidebarItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Exams",
    href: "/dashboard/topic-questions",
    icon: FileText,
  },
  {
    title: "Favorites",
    href: "/dashboard/favorites",
    icon: Heart,
  },
  {
    title: "Past Papers",
    href: "/dashboard/past-exams",
    icon: Clock,
  },
  {
    title: "Support",
    href: "/support",
    icon: HelpCircle,
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="hidden lg:flex h-full w-64 flex-col bg-white border-r border-[#E5E5E5] shadow-soft">
     

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {sidebarItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 mx-2",
                isActive
                  ? "bg-[#6B2D5C] text-white shadow-medium"
                  : "text-[#6B6B6B] hover:bg-[#F5F3F0] hover:text-[#2D2D2D] hover:shadow-soft"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.title}</span>
            </Link>
          )
        })}
      </nav>

      {/* Settings */}
      <div className="p-4 border-t border-border">
        <Link
          href="/settings"
          className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-[#6B6B6B] hover:bg-[#F5F3F0] hover:text-[#2D2D2D] transition-colors"
        >
          <Settings className="h-5 w-5" />
          <span>Settings</span>
        </Link>
      </div>
    </div>
  )
}
