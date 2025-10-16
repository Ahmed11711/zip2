"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import Image from "next/image"

const navItems = [
  {
    title: "Dashboard",
    href: "/teacher-dashboard/teacher",
  },
  {
    title: "Students",
    href: "/teacher-dashboard/students",
  },
  {
    title: "Reports",
    href: "/teacher-dashboard/reports",
  },
  {
    title: "Inquiries",
    href: "/teacher-dashboard/inquiries",
  },
]

export function TeacherNavigation() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-[#E5E5E5] bg-white px-4 md:px-6">
      <div className="flex items-center gap-4">
        <Link href="/teacher-dashboard/teacher" className="flex items-center gap-2">
          <div className="relative h-8 w-8 md:h-10 md:w-10">
            <Image
              src="/astra-logo.svg"
              alt="ASTAR Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <span className="hidden text-xl font-bold text-[#6B2D5C] md:inline-block">
            ASTAR
          </span>
        </Link>
      </div>
      
      <nav className="hidden md:flex items-center space-x-1">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                isActive
                  ? "bg-[#6B2D5C] text-white"
                  : "text-[#6B6B6B] hover:bg-[#F5F3F0] hover:text-[#2D2D2D]"
              )}
            >
              {item.title}
            </Link>
          )
        })}
      </nav>
      
      <div className="flex items-center gap-4">
        {/* Profile or additional navigation items can be added here */}
      </div>
    </header>
  )
}