'use client';

import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#5D1555] border-b border-[#5D1555]">
        <div className="w-full h-16 lg:h-25 relative">
          <div className="container mx-auto px-4 lg:px-6 h-full flex items-center justify-between">
            
            {/* Logo section */}
            <Link href="/dashboard/data-entry/exams" className="flex items-center">
          <div className="flex items-center gap-0" style={{ width: '146px', height: '80px' }}>
<div className="flex items-center justify-center" style={{ width: '60px', height: '60px' }}>
  <Image
    src="/astra-logo.svg"
    alt="Astra Logo"
    width={70}
    height={70}
    priority
  />
</div>
            
            
            <span 
              className="ml-2 "
              style={{ 
                fontFamily: 'Kameron, serif',
                fontSize: '20px',
                lineHeight: '24px',
                color: '#FFF2DD',
                width: '66px',
                height: '24px'
              }}
            >
              ASTAR
            </span>
          </div>
        </Link>


            {/* Desktop Navigation */}
            <nav className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 items-center space-x-8 xl:space-x-14">
              <Link 
                href="#about"
                className="transition-all duration-200 hover:scale-105 hover:text-[#FFD700]"
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: '18px',
                  color: '#FFF2DD',
                }}
              >
                About us
              </Link>
              <Link 
                href="#packages"
                className="transition-all duration-200 hover:scale-105 hover:text-[#FFD700]"
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: '18px',
                  color: '#FFF2DD',
                }}
              >
                Packages
              </Link>
              <Link 
                href="#privacy"
                className="transition-all duration-200 hover:scale-105 hover:text-[#FFD700]"
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: '18px',
                  color: '#FFF2DD',
                }}
              >
                Privacy Policy
              </Link>
              <Link 
                href="#contact"
                className="transition-all duration-200 hover:scale-105 hover:text-[#FFD700]"
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: '18px',
                  color: '#FFF2DD',
                }}
              >
                Contact us
              </Link>
            </nav>

            {/* Right side - Language selector and Auth buttons */}
            <div className="flex items-center space-x-4 lg:space-x-6">
              
              {/* Language Selector - Desktop */}
              <div className="hidden lg:flex items-center space-x-1 cursor-pointer group">
                <span 
                  className="transition-all duration-200 group-hover:text-[#FFD700]"
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '18px',
                    color: '#FFF2DD',
                  }}
                >
                  EN
                </span>
                <ChevronDown 
                  size={16} 
                  className="transition-all duration-200 group-hover:text-[#FFD700]"
                  style={{ color: '#FFF2DD' }}
                />
              </div>

              {/* Auth Buttons - Desktop */}
              <div className="hidden lg:flex items-center space-x-3 lg:space-x-4">
                <Link
                  href="/auth/login"
                  className=" px-4 py-2 lg:px-6 lg:py-2.5 border border-[#FFF2DD] rounded-lg transition-all duration-200 hover:bg-[#5D1555] hover:bg-opacity-10 hover:scale-105"
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '14px lg:text-base  font:bold',
                    color: '#FFF2DD',
                  }}
                >
                  Log In
                </Link>
                <Link
                  href="/auth/register"
                  className="px-4 py-2 lg:px-6 lg:py-2.5 bg-[#FFF2DD] rounded-lg transition-all duration-200 hover:bg-[#5D5111] hover:scale-105"
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '14px lg:text-base',
                    color: '#5D1555',
                    fontWeight: 500,
                  }}
                >
                  Sign Up
                </Link>
              </div>

              {/* Mobile menu button */}
              <button 
                className="lg:hidden p-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <svg 
                    className="w-6 h-6" 
                    fill="none" 
                    stroke="#FFF2DD" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M6 18L18 6M6 6l12 12" 
                    />
                  </svg>
                ) : (
                  <svg 
                    className="w-6 h-6" 
                    fill="none" 
                    stroke="#FFF2DD" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M4 6h16M4 12h16M4 18h16" 
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Dropdown */}
          {isMobileMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-[#5D1555] border-t border-[#6B215A] shadow-lg">
              <nav className="container mx-auto px-4 py-6 flex flex-col space-y-6">
                <Link 
                  href="#about"
                  className="py-3 transition-all duration-200 hover:text-[#FFD700] hover:pl-4 border-b border-[#6B215A]"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '18px',
                    color: '#FFF2DD',
                  }}
                >
                  About us
                </Link>
                <Link 
                  href="#packages"
                  className="py-3 transition-all duration-200 hover:text-[#FFD700] hover:pl-4 border-b border-[#6B215A]"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '18px',
                    color: '#FFF2DD',
                  }}
                >
                  Packages
                </Link>
                <Link 
                  href="#privacy"
                  className="py-3 transition-all duration-200 hover:text-[#FFD700] hover:pl-4 border-b border-[#6B215A]"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '18px',
                    color: '#FFF2DD',
                  }}
                >
                  Privacy Policy
                </Link>
                <Link 
                  href="#contact"
                  className="py-3 transition-all duration-200 hover:text-[#FFD700] hover:pl-4 border-b border-[#6B215A]"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '18px',
                    color: '#FFF2DD',
                  }}
                >
                  Contact us
                </Link>
                
                {/* Mobile Auth Buttons */}
                <div className="flex flex-col space-y-4 pt-4">
                  <Link
                    href="/auth/login"
                    className="px-6 py-3 border border-[#FFF2DD] rounded-lg text-center transition-all duration-200 hover:bg-[#FFF2DD] hover:bg-opacity-10"
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '16px',
                      color: '#FFF2DD',
                    }}
                  >
                    Log In
                  </Link>
                  <Link
                    href="/auth/register"
                    className="px-6 py-3 bg-[#FFF2DD] rounded-lg text-center transition-all duration-200 hover:bg-[#FFD700]"
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '16px',
                      color: '#5D1555',
                      fontWeight: 500,
                    }}
                  >
                    Sign Up
                  </Link>
                </div>

                {/* Mobile Language Selector */}
                <div className="flex items-center justify-center space-x-2 py-4 border-t border-[#6B215A]">
                  <span 
                    className="transition-all duration-200 hover:text-[#FFD700]"
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '16px',
                      color: '#FFF2DD',
                    }}
                  >
                    EN
                  </span>
                  <ChevronDown 
                    size={16} 
                    style={{ color: '#FFF2DD' }}
                  />
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main content */}
      <main className="pt-16 lg:pt-25">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-neutral-50">
        <div className="container mx-auto px-4 lg:px-6 py-8 lg:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-[#5D1555] rounded-full flex items-center justify-center">
                  <Image 
                    src="/astra-logo.svg" 
                    alt="Astra" 
                    width={40} 
                    height={40}
                    className="text-white"
                  />
                </div>
                <span 
                  className="text-lg font-semibold"
                  style={{ color: '#5D1555' }}
                >
                  ASTAR
                </span>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Create, manage, and deliver secure exams with auto‑grading and insights.
              </p>
            </div>
            
            <div>
              <p className="text-sm font-semibold mb-3" style={{ color: '#5D1555' }}>Accounts</p>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>
                  <a href="#" className="hover:text-[#5D1555] transition-colors duration-200">Student login</a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#5D1555] transition-colors duration-200">Teacher login</a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#5D1555] transition-colors duration-200">Create account</a>
                </li>
              </ul>
            </div>
            
            <div>
              <p className="text-sm font-semibold mb-3" style={{ color: '#5D1555' }}>About us</p>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>
                  <Link href="/about" className="hover:text-[#5D1555] transition-colors duration-200">Our team</Link>
                </li>
                <li>
                  <Link href="/packages" className="hover:text-[#5D1555] transition-colors duration-200">Packages</Link>
                </li>
              </ul>
            </div>
            
            <div>
              <p className="text-sm font-semibold mb-3" style={{ color: '#5D1555' }}>Contact</p>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li className="hover:text-[#5D1555] transition-colors duration-200">0116691033</li>
                <li className="hover:text-[#5D1555] transition-colors duration-200">mahmoud_ali@astar.click</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-neutral-200">
            <p className="text-xs text-neutral-500 text-center">
              © {new Date().getFullYear()} Astra. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}