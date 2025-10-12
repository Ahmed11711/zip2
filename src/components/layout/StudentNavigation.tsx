"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Logo } from "./logo"
import { LayoutDashboard, FileText, List, Sparkles, Star, Settings, BarChart3 } from 'lucide-react'

const navItems = [
  { href: "/student-dashboard", label: "Dashboard", icon: LayoutDashboard },
  {     href: "/student-dashboard/past-papers",
    label: "Past Papers", icon: FileText },
    { href: "/student-dashboard/topic-questions", label: "Topic-wise Questions", icon: List },
    { href: "/student-dashboard/ask-ai", label: "Ask Ai", icon: Sparkles },
  { href: "/student-dashboard/upgrade-packages", label: "Upgrade Packages", icon: Star },
]

export function TopNavigation() {
  const pathname = usePathname()

  return (
    <header className="bg-white border-b border-[#E5E3E0] sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Logo />

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive ? "bg-[#6B2D5C] text-white" : "text-[#6B6B6B] hover:bg-[#FAF9F7]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Mobile menu button */}
          <button className="lg:hidden p-2 text-[#6B6B6B] hover:text-[#2D2D2D]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}

export function SideNavigation() {
  const pathname = usePathname()

  const sideItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/dashboard/topic-questions", icon: BarChart3, label: "topic-questions" },
    { href: "/exams", icon: FileText, label: "Exams" },
    { href: "/favorites", icon: Star, label: "Favorites" },
    { href: "/dashboard/past-exams",   icon: List, label: "Past Papers" },    

    { href: "/support", icon: Settings, label: "Support" },
  ]

  return (
    <aside className="hidden lg:flex w-16 bg-white border-r border-[#E5E3E0] flex-col items-center py-6 gap-4">
      {sideItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              isActive ? "bg-[#6B2D5C] text-white" : "text-[#6B6B6B] hover:bg-[#FAF9F7]"
            }`}
            title={item.label}
          >
            <Icon className="w-5 h-5" />
          </Link>
        )
      })}

      <div className="mt-auto">
        <button className="w-10 h-10 rounded-full flex items-center justify-center text-[#6B6B6B] hover:bg-[#FAF9F7] transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </aside>
  )
}



