"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, FileText, List, Sparkles, Star } from "lucide-react"

const navItems = [
  { href: "/student-dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/student-dashboard/past-papers", label: "Past Papers", icon: FileText },
  { href: "/student-dashboard/topic-questions", label: "Topic-wise Questions", icon: List },
  { href: "/student-dashboard/ask-ai", label: "Ask Ai", icon: Sparkles },
  { href: "/student-dashboard/upgrade-packages", label: "Upgrade Packages", icon: Star },
]

export function TopNavigation() {
  const pathname = usePathname()

  return (
    <header className="bg-transparent py-8 sticky top-0 z-50">
      <div className="mx-auto w-full max-w-[948px] px-4">
        <div className="bg-white rounded-[50px] shadow-sm border border-gray-100">
          <div className="flex items-center justify-between px-1 py-1">
            <div className="pl-3">
           
            </div>

            <nav className="hidden lg:flex items-center gap-4 pr-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2 px-4 py-3 rounded-[50px] text-base font-normal transition-all font-sans ${
                      isActive ? "bg-[#5D1555] text-white" : "text-[#555555] hover:bg-gray-50"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="whitespace-nowrap">{item.label}</span>
                  </Link>
                )
              })}
            </nav>

            {/* Mobile menu button */}
            <button className="lg:hidden p-2 text-[#555555] hover:text-[#2D2D2D]">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export function SideNavigation() {}
