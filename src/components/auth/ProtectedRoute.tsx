"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: string;
}

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const router = useRouter();
  // Example: replace with your real auth/role logic
  const user = { role: "data_entry", isAuthenticated: true };

  useEffect(() => {
    if (!user.isAuthenticated) {
      router.push("/login");
    } else if (requiredRole && user.role !== requiredRole) {
      router.push("/unauthorized");
    }
  }, [user, requiredRole, router]);

  if (!user.isAuthenticated || (requiredRole && user.role !== requiredRole)) {
    return null; // or a loading spinner
  }

  return <>{children}</>;
}
