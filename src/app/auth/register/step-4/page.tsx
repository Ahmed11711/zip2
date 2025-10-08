"use client";

import { useRouter } from "next/navigation";
import { useRegister, RegisterProvider } from "../../RegisterContext";
import { useState } from "react";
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
          {/* Logo Image Container */}
          <div className="w-12 h-12 rounded-lg flex items-center justify-center">
            <img 
              src="/astra-logo.svg" // Replace with your actual logo path
              alt="Astar Logo" 
              className="w-full h-full object-contain"
              onError={(e) => {
                // Fallback if logo image doesn't exist
                e.currentTarget.style.display = 'none';
                const fallback = e.currentTarget.nextElementSibling;
                if (fallback) fallback.style.display = 'block';
              }}
            />
            {/* Fallback logo - Only shows if main image fails */}
            <div 
              className="w-full h-full bg-[#5D1555] rounded-lg hidden flex items-center justify-center"
            >
              <span className="text-white font-bold text-sm">A</span>
            </div>
          </div>
          <span className="text-xl font-semibold text-white">ASTAR</span>
        </div>
      </div>

      {/* Desktop Navigation - Navigation Links & Language Selector */}
      <div className="hidden md:flex items-center space-x-4">
        {/* Navigation Links */}
        <div className="flex items-center space-x-2">
          {/* Home Button */}
          <button 
            onClick={() => window.location.href = '/'}
            className="text-white hover:text-gray-200 transition-colors px-3 py-2 rounded-lg hover:bg-white/10 font-medium text-sm"
          >
            Home
          </button>
          
          {/* Login Button */}
          <button 
            onClick={() => window.location.href = '/auth/login'}
            className="text-white hover:text-gray-200 transition-colors px-3 py-2 rounded-lg hover:bg-white/10 font-medium text-sm"
          >
            Login
          </button>
        </div>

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
          {/* Mobile Navigation Links */}
          <div className="flex flex-col space-y-2">
            <button 
              onClick={() => {
                window.location.href = '/';
                setIsMenuOpen(false);
              }}
              className="text-white hover:text-gray-200 transition-colors px-4 py-2 text-left hover:bg-white/10 rounded-lg font-medium"
            >
              Home
            </button>
            <button 
              onClick={() => {
                window.location.href = '/auth/login';
                setIsMenuOpen(false);
              }}
              className="text-white hover:text-gray-200 transition-colors px-4 py-2 text-left hover:bg-white/10 rounded-lg font-medium"
            >
              Login
            </button>
          </div>

          {/* Mobile Language Selector */}
          <div className="flex items-center justify-between p-2">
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

function Step4Inner() {
  const router = useRouter();
  const { data, setData } = useRegister();

  const plans = [
    { 
      id: 'starter', 
      name: 'Starter Plan', 
      price: '1000 EGP',
      features: [
        'Up to 10 exams',
        '50 students',
        'Objective questions',
        'Basic support'
      ]
    },
    { 
      id: 'standard', 
      name: 'Standard Plan', 
      price: '2500 EGP',
      features: [
        'Unlimited exams',
        '200 students',
        'Essay questions',
        'Basic support'
      ]
    },
    { 
      id: 'premium', 
      name: 'Premium Plan', 
      price: '5000 EGP',
      features: [
        'Unlimited exams',
        '1,000 students',
        'Smart grading',
        'Exam history'
      ]
    },
    { 
      id: 'customized', 
      name: 'Customized', 
      price: 'Custom',
      features: [
        'Unlimited students',
        'Auto-marking',
        'Advanced analytics',
        'Priority support'
      ]
    },
  ];

  const selectPlan = (id: string) => {
    setData({ plan: id as any });
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: "url('/step2.png')",
        backgroundPosition: "center 20%",
      }}
    >
      <Navbar />
      
      <div className="max-w-4xl mx-auto p-4 sm:p-6 mt-8 md:mt-16 lg:mt-24">
        {/* Main Card Container */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">

          {/* Header Section */}
          <div className="bg-white px-4 sm:px-6 md:px-8 pt-6 md:pt-8">
            <div className="text-center mb-6">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Create Your Account
              </h1>
              <p className="text-sm sm:text-base text-gray-600">
                Join Astar today and start practicing smarter with secure online exams
              </p>
            </div>

            {/* Progress Steps  */}
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-1 sm:space-x-2 md:space-x-4">
                {/* Step 1 */}
                <div className="flex items-center">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-[#5D1555] text-white flex items-center justify-center text-xs sm:text-sm font-medium">
                    1
                  </div>
                  <span className="ml-1 sm:ml-2 text-xs sm:text-sm font-medium text-gray-700 hidden sm:inline">User Type</span>
                  <span className="ml-1 sm:ml-2 text-xs sm:text-sm font-medium text-gray-700 sm:hidden">Type</span>
                </div>
                
                {/* Connector 1 */}
                <div className="w-4 sm:w-6 h-0.5 bg-[#5D1555]"></div>
                
                {/* Step 2 */}
                <div className="flex items-center">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-[#5D1555] text-white flex items-center justify-center text-xs sm:text-sm font-medium">
                    2
                  </div>
                  <span className="ml-1 sm:ml-2 text-xs sm:text-sm font-medium text-gray-700 hidden sm:inline">Account Information</span>
                  <span className="ml-1 sm:ml-2 text-xs sm:text-sm font-medium text-gray-700 sm:hidden">Account</span>
                </div>
                
                {/* Connector 2 */}
                <div className="w-4 sm:w-6 h-0.5 bg-[#5D1555]"></div>
                
                {/* Step 3 */}
                <div className="flex items-center">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-[#5D1555] text-white flex items-center justify-center text-xs sm:text-sm font-medium">
                    3
                  </div>
                  <span className="ml-1 sm:ml-2 text-xs sm:text-sm font-medium text-gray-700 hidden sm:inline">Educational Details</span>
                  <span className="ml-1 sm:ml-2 text-xs sm:text-sm font-medium text-gray-700 sm:hidden">Education</span>
                </div>
                
                {/* Connector 3 */}
                <div className="w-4 sm:w-6 h-0.5 bg-[#5D1555]"></div>
                
                {/* Step 4 */}
                <div className="flex items-center">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-[#5D1555] text-white flex items-center justify-center text-xs sm:text-sm font-medium">
                    4
                  </div>
                  <span className="ml-1 sm:ml-2 text-xs sm:text-sm font-medium text-gray-900 hidden sm:inline">Package Selection</span>
                  <span className="ml-1 sm:ml-2 text-xs sm:text-sm font-medium text-gray-900 sm:hidden">Package</span>
                </div>
              </div>
            </div>
          </div>

          {/* Plans Section */}
          <div className="px-4 sm:px-6 md:px-8 pb-6 md:pb-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 justify-items-center">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  onClick={() => selectPlan(plan.id)}
                  className={`rounded-2xl w-[173px] h-[247px] mx-auto border-2 p-4 cursor-pointer transition-all duration-200 flex flex-col ${
                    (data as any).plan === plan.id
                      ? 'border-[#FFF2F4] bg-[#F1566A] shadow-md' 
                      : 'border-gray-200 bg-white hover:border-[#5D1555] hover:shadow-md'
                  }`}
                >
                  {/* Plan Header */}
                  <div className="text-center mb-3 flex-shrink-0">
                    <h3 className={`text-sm font-bold leading-tight ${
                      data.plan === plan.id ? 'text-[#ffffff]' : 'text-gray-900'
                    }`}>
                      {plan.name}
                    </h3>
                    <div className={`text-lg font-bold mt-1 ${
                      data.plan === plan.id ? 'text-[#ffffff]' : 'text-gray-900'
                    }`}>
                      {plan.price}
                    </div>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-1.5 flex-grow overflow-hidden">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg 
                          className={`w-3 h-3 mt-0.5 mr-2 flex-shrink-0 ${
                            data.plan === plan.id ? 'text-[#ffffff]' : 'text-gray-400'
                          }`} 
                          fill="currentColor" 
                          viewBox="0 0 20 20"
                        >
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className={`text-xs leading-tight ${
                          data.plan === plan.id ? 'text-[#ffffff]' : 'text-gray-600'
                        }`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Selection Indicator */}
                  <div className="mt-3 text-center flex-shrink-0">
                    <div className={`w-5 h-5 rounded-full border-2 mx-auto flex items-center justify-center ${
                      data.plan === plan.id 
                        ? 'border-[#ffffff] bg-[#FFF2F4]' 
                        : 'border-gray-300'
                    }`}>
                      {data.plan === plan.id && (
                        <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-0 pt-6 md:pt-8 mt-6 md:mt-8 border-t border-gray-200">
              <button 
                onClick={() => router.back()} 
                className="px-6 sm:px-8 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors font-medium order-2 sm:order-1"
              >
                Previous
              </button>
              <button 
                onClick={() => router.push('/auth/register/submit')} 
                disabled={!data.plan}
                className={`px-6 sm:px-8 py-3 rounded-lg font-medium transition-colors order-1 sm:order-2 ${
                  data.plan 
                    ? 'bg-[#5D1555] text-white hover:bg-[#4a1144]' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Step4() {
  return (
    <RegisterProvider>
      <Step4Inner />
    </RegisterProvider>
  );
}