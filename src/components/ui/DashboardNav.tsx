'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function DashboardNav() {
  const pathname = usePathname();
  const isCreateExam = pathname === '/dashboard/data-entry';

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center">
          <Image
            className="h-8 w-auto"
            src="/astra-logo.svg"
            alt="Astra Logo"
            width={32}
            height={32}
            priority
          />
         <span className="ml-2 text-xl font-bold" style={{ color: '#5D1555' }}>
    ASTAR
  </span> 

        </Link>

        {/* Center label when creating exam */}
        {isCreateExam ? (
          <div className="absolute left-1/2 -translate-x-1/2">
            <span className="text-lg font-semibold text-gray-900">Add New Exam</span>
          </div>
        ) : (
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center space-x-4">
            <Link
              href="/dashboard"
              className="px-4 py-2 rounded-full text-sm font-medium"
              style={{ backgroundColor: '#EEE7EE', color: '#5D1555' }}
            >
              Dashboard
            </Link>
            <Link
              href="/dashboard/past-exams"
              className="px-4 py-2 rounded-full text-sm font-medium"
              style={{ backgroundColor: '#5D1555', color: '#ffffff' }}
            >
              Past Exams
            </Link>
          </div>
        )}

        {/* Right spacer to balance flex */}
        <div className="w-10" />
      </div>
    </nav>
  );
}