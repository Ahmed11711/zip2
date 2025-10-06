"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button/index"
import { cn } from "@/lib/utils"

const navigationItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
  },
  {
    title: "Past Papers",
    href: "/dashboard/past-papers",
  },
  {
    title: "Topic-wise Questions",
    href: "/dashboard/topic-questions",
  },
  {
    title: "Ask AI",
    href: "/ask-ai",
  },
  {
    title: "Upgrade Packages",
    href: "/packages",
  },
]

export function TopNavigation() {
  const pathname = usePathname()

  return (
    <header className="bg-white border-b border-[#E5E5E5] shadow-soft sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <span className="font-bold text-xl text-[#6B2D5C]">ASTAR</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors px-3 py-2 rounded-lg",
                  isActive
                    ? "bg-[#6B2D5C] text-white"
                    : "text-[#6B6B6B] hover:text-[#2D2D2D]"
                )}
              >
                {item.title}
              </Link>
            )
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button className="lg:hidden p-2 text-[#6B6B6B] hover:text-[#2D2D2D]">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* User Actions */}
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm">
            Profile
          </Button>
          <Button size="sm">
            Logout
          </Button>
        </div>
      </div>
    </header>
  )
}
