import { redirect } from "next/navigation";
import { Metadata } from "next";

// Export metadata for this page (improves SEO)
export const metadata: Metadata = {
  // title: "Astra | Home",
  // description: "Welcome to Astra - The advanced e-learning platform",
  // description: "Astra is an advanced e-learning platform designed to enhance learning experiences for students and educators alike. Join us to explore a world of knowledge and interactive learning.",
  // keywords: ["Astra", "E-learning", "Education", "Online Learning", "Quizzes", "Exams", "Teachers", "Students"],
  // authors: [{ name: "Astra Team", url: "https://astra.com" }],
};

// Use Server Component for better performance
export default function Home() {
  // Redirect to dashboard page
  redirect('/dashboard/data-entry/exams');
  return null;
}
