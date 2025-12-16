"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// Navbar Component (same as Step 2)
function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [language, setLanguage] = useState("EN");

  return (
    <nav className="bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo with image */}
          <div className="flex-shrink-0 flex items-center">
            <div className="flex items-center space-x-3">
              {/* Logo Image */}
            <div className="w-12 h-12 rounded-lg flex items-center justify-center">
            <img 
              src="/astra-logo.svg" // Replace with your actual logo path
              alt="Astar Logo" 
              className="w-full h-full object-contain"
              onError={(e) => {
                // Fallback if logo image doesn't exist
                e.currentTarget.style.display = 'none';
                const fallback = e.currentTarget.nextElementSibling;
                if (fallback) (fallback as HTMLElement).style.display = 'block';
              }}
            />
            {/* Fallback logo - Only shows if main image fails */}
            <div 
              className="w-full h-full bg-[#5D1555] rounded-lg hidden flex items-center justify-center"
            >
              <span className="text-white font-bold text-sm">A</span>
            </div>
          </div>
              <span className="text-xl font-bold text-white">ASTAR</span>
            </div>
          </div>

          {/* Desktop Navigation - Home, Login, and Language Selector */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Home Link */}
            <Link
              href="/"
              className="text-white hover:text-gray-200 transition-colors font-medium px-3 py-2 rounded-lg hover:bg-white/10"
            >
              Home
            </Link>

            {/* Register Link */}
            <Link
              href="/auth/register"
              className="text-white hover:text-gray-200 transition-colors font-medium px-3 py-2 rounded-lg hover:bg-white/10"
            >
              Register
            </Link>

            {/* Language Selector with Arrow */}
            <div className="relative group">
              <div className="flex items-center space-x-1 cursor-pointer px-3 py-2 rounded-lg hover:bg-white/10 transition-colors">
                <span className="text-white font-medium text-sm">{language}</span>
                <svg 
                  className="w-4 h-4 text-white transition-transform group-hover:rotate-180" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              
              {/* Dropdown Menu */}
              <div className="absolute right-0 top-full mt-1 w-32 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-1">
                  <button
                    onClick={() => setLanguage("EN")}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                      language === "EN" ? "text-[#5D1555] font-medium bg-purple-50" : "text-gray-700"
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => setLanguage("AR")}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                      language === "AR" ? "text-[#5D1555] font-medium bg-purple-50" : "text-gray-700"
                    }`}
                  >
                    العربية
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-gray-200 transition-colors p-2"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/20 py-4">
            <div className="flex flex-col space-y-4">
              {/* Home Link */}
              <Link
                href="/"
                className="text-white hover:text-gray-200 transition-colors font-medium px-4 py-2 rounded-lg hover:bg-white/10"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>

              {/* Register Link */}
              <Link
                href="/auth/register"
                className="text-white hover:text-gray-200 transition-colors font-medium px-4 py-2 rounded-lg hover:bg-white/10"
                onClick={() => setIsMenuOpen(false)}
              >
                Register
              </Link>

              {/* Mobile Language Selector */}
              <div className="flex items-center justify-between px-4 py-2">
                <span className="text-white font-medium">Language</span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      setLanguage("EN");
                      setIsMenuOpen(false);
                    }}
                    className={`px-3 py-1 rounded text-sm ${
                      language === "EN" 
                        ? "bg-white text-[#5D1555] font-medium" 
                        : "text-white border border-white/30"
                    }`}
                  >
                    EN
                  </button>
                  <button
                    onClick={() => {
                      setLanguage("AR");
                      setIsMenuOpen(false);
                    }}
                    className={`px-3 py-1 rounded text-sm ${
                      language === "AR" 
                        ? "bg-white text-[#5D1555] font-medium" 
                        : "text-white border border-white/30"
                    }`}
                  >
                    AR
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.message || "Invalid credentials");
      }
      router.replace("/");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Login failed";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('/step2.png')",
          backgroundPosition: "center 20%",
        }}
      />
      
      {/* Semi-transparent overlay */}
     
      
      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        
        <div className="max-w-md mx-auto p-6 mt-16 md:mt-24">
          {/* Main Card Container */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
            {/* Header Section inside the card */}
            <div className="bg-white px-6 md:px-8 pt-6 md:pt-8">
              <div className="text-center mb-6">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  Welcome Back
                </h1>
                <p className="text-gray-600">
                  Login to access your dashboard
                </p>
              </div>
            </div>

            {/* Form Section */}
            <div className="px-6 md:px-8 pb-6 md:pb-8">
              <form onSubmit={onSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={`w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5D1555] focus:border-transparent border-gray-300`}
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className={`w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5D1555] focus:border-transparent border-gray-300`}
                    placeholder="••••••••"
                  />
                </div>

                {error && (
                  <div className="text-sm text-red-600 mt-2" role="alert">{error}</div>
                )}

                {/* Login Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-[#5D1555] text-white py-3 font-medium hover:bg-[#4a1144] transition-colors disabled:opacity-70"
                  >
                    {loading ? "Signing in..." : "Sign in"}
                  </button>
                </div>

                {/* Register Link */}
                <div className="text-center pt-4 border-t border-gray-200">
                  <p className="text-gray-600 text-sm">
                    Don't have an account?{" "}
                    <Link 
                      href="/auth/register" 
                      className="text-[#5D1555] hover:text-[#4a1144] font-medium transition-colors"
                    >
                      Register here
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}