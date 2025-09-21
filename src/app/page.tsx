import { redirect } from "next/navigation";
import { Metadata } from "next";

// Export metadata for this page (improves SEO)
export const metadata: Metadata = {
  title: "Astra | Home",
  description: "Welcome to Astra - The advanced e-learning platform",
};

// Use Server Component for better performance
export default function Home() {
  // Redirect to dashboard page
  redirect("/dashboard");
  
  // This won't be rendered due to the redirect
  return null;
}
