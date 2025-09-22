'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function DashboardNav() {
  return (
    <nav className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center">
          <Link href="/dashboard" className="flex items-center">
            <Image
              className="h-8 w-auto"
              src="/astra-logo.svg"
              alt="Astra Logo"
              width={32}
              height={32}
              priority
            />
            <span className="ml-2 text-xl font-bold text-gray-900">ASTAR</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}