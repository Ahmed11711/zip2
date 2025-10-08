'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown, Phone, Mail, Facebook, Youtube, Linkedin, Instagram } from 'lucide-react';
import { useState } from 'react';

export default function MarketingFrame({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <header className="sticky top-0 z-40 bg-[#5D1555] border-b border-[#5D1555]">
        <div className="w-full h-16 lg:h-30 relative">
          <div className="container mx-auto px-4 lg:px-6 h-full flex items-center justify-between">
            <Link href="/" className="flex items-center">
              <div className="flex items-center gap-0 w-auto lg:w-[146px] h-16 lg:h-20">
                <div className="flex items-center justify-center w-12 h-12 lg:w-16 lg:h-16">
                  <Image src="/astra-logo.svg" alt="Astra Logo" width={70} height={70} priority className="w-10 h-10 lg:w-14 lg:h-14" />
                </div>
                <span className="ml-2 font-['Kameron'] text-lg lg:text-xl font-semibold text-[#FFF2DD]">ASTAR</span>
              </div>
            </Link>

            <nav className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 items-center space-x-6 xl:space-x-10">
              {[
                { href: '/about', label: 'About us' },
                { href: '/packages', label: 'Packages' },
                { href: '/privacy-policy', label: 'Privacy Policy' },
                { href: '/contact', label: 'Contact us' },
              ].map((link) => (
                <Link 
                  key={link.href}
                  href={link.href}
                  className={`relative transition-all duration-200 hover:text-[#FFD700] font-['Poppins'] text-base xl:text-lg text-[#FFF2DD] py-2 ${
                    activeLink === link.href ? 'text-[#FFD700]' : ''
                  }`}
                  onClick={() => setActiveLink(link.href)}
                >
                  {link.label}
                  {activeLink === link.href && (
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#FFD700]"></div>
                  )}
                </Link>
              ))}
              <Link 
                href="/" 
                className="px-4 py-2 bg-[#FFF2DD] rounded-lg transition-all duration-200 hover:bg-[#FFC6CD] font-['Poppins'] text-base text-[#5D1555] font-medium"
              >
                Data Entry
              </Link>
            </nav>

            <div className="flex items-center space-x-4 lg:space-x-6">
              <div className="hidden lg:flex items-center space-x-1 cursor-pointer group">
                <span className="transition-all duration-200 group-hover:text-[#FFD700] font-['Poppins'] text-base text-[#FFF2DD]">EN</span>
                <ChevronDown size={16} className="transition-all duration-200 group-hover:text-[#FFD700] text-[#FFF2DD]" />
              </div>
              <div className="hidden lg:flex items-center space-x-3">
                <Link 
                  href="/auth/login" 
                  className="px-4 py-2 border border-[#FFF2DD] rounded-lg transition-all duration-200 hover:bg-[#5D1555] hover:bg-opacity-10 hover:scale-105 font-['Poppins'] text-sm lg:text-base text-[#FFF2DD] font-medium"
                >
                  Log In
                </Link>
                <Link 
                  href="/auth/register" 
                  className="px-4 py-2 bg-[#FFF2DD] rounded-lg transition-all duration-200 hover:bg-[#FFD700] hover:scale-105 font-['Poppins'] text-sm lg:text-base text-[#5D1555] font-medium"
                >
                  Sign Up
                </Link>
              </div>
              <button 
                className="lg:hidden p-2" 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="#FFF2DD" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="#FFF2DD" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-[#5D1555] border-t border-[#6B215A] shadow-lg">
              <nav className="container mx-auto px-4 py-6 flex flex-col space-y-4">
                {[
                  { href: '/about', label: 'About us' },
                  { href: '/packages', label: 'Packages' },
                  { href: '/privacy-policy', label: 'Privacy Policy' },
                  { href: '/contact', label: 'Contact us' },
                  { href: '/dashboard/data-entry/exams', label: 'Data Entry' },
                ].map((link) => (
                  <Link 
                    key={link.href}
                    href={link.href}
                    className={`py-3 transition-all duration-200 hover:text-[#FFD700] border-b border-[#6B215A] font-['Poppins'] text-base text-[#FFF2DD] ${
                      activeLink === link.href ? 'text-[#FFD700] pl-4 border-l-2 border-[#FFD700]' : 'hover:pl-4'
                    }`}
                    onClick={() => {
                      setActiveLink(link.href);
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="flex flex-col space-y-3 pt-4">
                  <Link 
                    href="/auth/login" 
                    className="px-6 py-3 border border-[#FFF2DD] rounded-lg text-center transition-all duration-200 hover:bg-[#FFF2DD] hover:bg-opacity-10 font-['Poppins'] text-base text-[#FFF2DD]"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Log In
                  </Link>
                  <Link 
                    href="/auth/register" 
                    className="px-6 py-3 bg-[#FFF2DD] rounded-lg text-center transition-all duration-200 hover:bg-[#FFD700] font-['Poppins'] text-base text-[#5D1555] font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </div>
                <div className="flex items-center justify-center space-x-2 py-4 border-t border-[#6B215A]">
                  <span className="font-['Poppins'] text-base text-[#FFF2DD]">EN</span>
                  <ChevronDown size={16} className="text-[#FFF2DD]" />
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      <main className="min-h-[40vh] pb-10 md:pb-14">{children}</main>

<footer className="w-full bg-white">
  <div className="w-full flex flex-col gap-8 md:gap-12 py-8 md:py-12">
    {/* Top Section */}
    <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-4 px-4">
      {/* Logo - Starting from the very left of the page */}
      <div className="flex items-center justify-start w-full md:w-auto md:pl-4 lg:pl-8">
        <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full bg-[url('/astra-logo.svg')] bg-center bg-cover bg-no-repeat"></div>
      </div>
      
      {/* Navigation Links - Hidden on mobile, shown on tablet+ */}
      <div className="hidden md:flex items-center flex-wrap gap-4 lg:gap-8 justify-center flex-1 md:pr-4">
        {['About US', 'Privacy Policy', 'Contact Us', 'Log In', 'Sign Up'].map((item) => (
          <Link 
            key={item} 
            href="#" 
            className="font-semibold text-[#6B4D67] text-sm lg:text-base hover:text-[#5D1555] transition-colors"
          >
            {item}
          </Link>
        ))}
      </div>
      
      {/* Social Media */}
      <div className="flex items-center gap-3 lg:gap-4 md:pr-4 lg:pr-8">
        {[Facebook, Youtube, Linkedin, Instagram].map((Icon, i) => (
          <Link 
            key={i} 
            href="#" 
            className="rounded-full flex items-center justify-center hover:opacity-80 transition-all duration-200 hover:scale-105 w-10 h-10 lg:w-12 lg:h-12 bg-[#5D1555]"
          >
            <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-white" strokeWidth={1.5} />
          </Link>
        ))}
      </div>
    </div>

    {/* Mobile Navigation Links - Only show on mobile */}
    <div className="md:hidden w-full px-4">
      <div className="flex flex-wrap justify-center gap-4">
        {['About US', 'Privacy Policy', 'Contact Us', 'Log In', 'Sign Up'].map((item) => (
          <Link 
            key={item} 
            href="#" 
            className="font-semibold text-[#6B4D67] text-sm hover:text-[#5D1555] transition-colors px-3 py-1"
          >
            {item}
          </Link>
        ))}
      </div>
    </div>

    {/* Divider */}
    <div className="w-full border-t border-[#D9D9D9]"></div>

    {/* Bottom Section - Text shifted to the right */}
    <div className="w-full">
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 md:pl-8 lg:pl-12 px-4 md:px-0">
        {/* Accounts */}
        <div className="flex flex-col gap-4 text-center md:text-left md:pl-2">
          <span className="text-[#6B4D67] text-lg font-semibold tracking-wide">Accounts</span>
          <div className="flex flex-col gap-3">
            {['Student login', 'Teacher login', 'Content creator Login', 'School login', 'Create account'].map((item) => (
              <Link 
                key={item} 
                href="#" 
                className="font-semibold text-[#6B4D67] text-base hover:text-[#5D1555] transition-colors py-1.5"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        {/* About us */}
        <div className="flex flex-col gap-4 text-center md:text-left md:pl-2">
          <span className="text-[#6B4D67] text-lg font-semibold tracking-wide">About us</span>
          <div className="flex flex-col gap-3">
            {['About us', 'Success Stories', 'Our team'].map((item) => (
              <Link 
                key={item} 
                href="#" 
                className="font-semibold text-[#6B4D67] text-base hover:text-[#5D1555] transition-colors py-1.5"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        {/* Packages */}
        <div className="flex flex-col gap-4 text-center md:text-left md:pl-2">
          <span className="text-[#6B4D67] text-lg font-semibold tracking-wide">Packages</span>
          <div className="flex flex-col gap-3">
            {['Starter', 'Standard', 'Premium', 'Unlimited'].map((item) => (
              <Link 
                key={item} 
                href="#" 
                className="font-semibold text-[#6B4D67] text-base hover:text-[#5D1555] transition-colors py-1.5"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact US */}
        <div className="flex flex-col gap-4 text-center md:text-left md:pl-2">
          <span className="text-[#6B4D67] text-lg font-semibold tracking-wide">Contact US</span>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-center md:justify-start gap-3 py-1.5">
              <Phone className="w-5 h-5 text-[#5D1555] flex-shrink-0" />
              <span className="font-semibold text-[#5D1555] text-base">01116691033</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3 py-1.5">
              <Mail className="w-5 h-5 text-[#5D1555] flex-shrink-0" />
              <span className="font-semibold text-[#5D1555] text-base break-words">mahmoud_ali@astar.click</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</footer>
    </div>
  );
}