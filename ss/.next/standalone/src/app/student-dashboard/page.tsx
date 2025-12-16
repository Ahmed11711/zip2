'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const router = useRouter();

  // Redirect to student dashboard by default
  useEffect(() => {
    router.push('/student-dashboard/student');
  }, [router]);

  return (
    <div className="min-h-screen bg-[#F5F3F0] flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6B2D5C] mx-auto mb-4"></div>
        <p className="text-[#6B6B6B]">Redirecting to dashboard...</p>
      </div>
    </div>
  );
}