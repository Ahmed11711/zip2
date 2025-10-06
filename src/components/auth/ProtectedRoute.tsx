"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: string;
}

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // For demo purposes, we'll assume the user is authorized
    // In a real app, you would check the user's session/token and role
    setIsAuthorized(true);
    setLoading(false);
    
    // Example of real authentication check:
    // const checkAuth = async () => {
    //   try {
    //     const response = await fetch('/api/auth/check', {
    //       credentials: 'include'
    //     });
    //     const data = await response.json();
    //     
    //     if (data.authenticated && (!requiredRole || data.role === requiredRole)) {
    //       setIsAuthorized(true);
    //     } else {
    //       router.push('/auth/login');
    //     }
    //   } catch (error) {
    //     console.error('Auth check failed:', error);
    //     router.push('/auth/login');
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // 
    // checkAuth();
  }, [router, requiredRole]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6B2D5C] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthorized) {
    return null; // This will never render as the useEffect will redirect
  }

  return <>{children}</>;
}