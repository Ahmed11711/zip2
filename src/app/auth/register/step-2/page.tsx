"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRegister, RegisterProvider } from "../../RegisterContext";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

// Navbar Component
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

const schema = z.object({
  first_name: z.string().min(2, "First name is too short"),
  last_name: z.string().min(2, "Last name is too short"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "At least 8 characters"),
  confirm_password: z.string().min(8, "At least 8 characters"),
}).refine((v) => v.password === v.confirm_password, {
  message: "Passwords do not match",
  path: ["confirm_password"],
});

type FormValues = z.infer<typeof schema>;

function Step2Inner() {
  const router = useRouter();
  const { data, setData } = useRegister();
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      first_name: data.first_name,
      last_name: data.last_name,
      email: data.email,
      password: data.password,
      confirm_password: data.confirm_password,
    }
  });

  const onSubmit = (values: FormValues) => {
    setData(values);
    router.push("/auth/register/step-3");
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
      
      {/* Added margin-top to push the card down */}
      <div className="max-w-4xl mx-auto p-6 mt-16 md:mt-24">
        {/* Main Card Container */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          {/* Header Section inside the card */}
          <div className="bg-white px-6 md:px-8 pt-6 md:pt-8">
            <div className="text-center mb-6">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Create Your Account
              </h1>
              <p className="text-gray-600">
                Join Astar today and start practicing smarter with secure online exams
              </p>
            </div>

            {/* Progress Steps - Matching the image style */}
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-2 md:space-x-4">
                {/* Step 1 */}
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-[#5D1555] text-white flex items-center justify-center text-sm font-medium">
                    1
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-700">User Type</span>
                </div>
                
                {/* Connector 1 */}
                <div className="w-6 h-0.5 bg-[#5D1555]"></div>
                
                {/* Step 2 */}
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-[#5D1555] text-white flex items-center justify-center text-sm font-medium">
                    2
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-900">Account Information</span>
                </div>
                
                {/* Connector 2 */}
                <div className="w-6 h-0.5 bg-gray-300"></div>
                
                {/* Step 3 */}
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-sm font-medium">
                    3
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-500">Educational Details</span>
                </div>
                
                {/* Connector 3 */}
                <div className="w-6 h-0.5 bg-gray-300"></div>
                
                {/* Step 4 */}
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-sm font-medium">
                    4
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-500">Package Selection</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="px-6 md:px-8 pb-6 md:pb-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* First Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name
                  </label>
                  <input 
                    className={`w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5D1555] focus:border-transparent ${
                      errors.first_name ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Ahmed"
                    {...register('first_name')} 
                  />
                  {errors.first_name && (
                    <p className="text-sm text-red-600 mt-1">{errors.first_name.message}</p>
                  )}
                </div>

                {/* Last Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name
                  </label>
                  <input 
                    className={`w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5D1555] focus:border-transparent ${
                      errors.last_name ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Mohammed"
                    {...register('last_name')} 
                  />
                  {errors.last_name && (
                    <p className="text-sm text-red-600 mt-1">{errors.last_name.message}</p>
                  )}
                </div>

                {/* Email */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input 
                    type="email"
                    className={`w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5D1555] focus:border-transparent ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="AhmedMohammed@gmail.com"
                    {...register('email')} 
                  />
                  {errors.email && (
                    <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input 
                    type="password"
                    className={`w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5D1555] focus:border-transparent ${
                      errors.password ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="********"
                    {...register('password')} 
                  />
                  {errors.password && (
                    <p className="text-sm text-red-600 mt-1">{errors.password.message}</p>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <input 
                    type="password"
                    className={`w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5D1555] focus:border-transparent ${
                      errors.confirm_password ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="********"
                    {...register('confirm_password')} 
                  />
                  {errors.confirm_password && (
                    <p className="text-sm text-red-600 mt-1">{errors.confirm_password.message}</p>
                  )}
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6 border-t border-gray-200">
                <button 
                  type="button" 
                  onClick={() => router.back()} 
                  className="px-8 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors font-medium"
                >
                  Previous
                </button>
                <button 
                  type="submit" 
                  className="px-8 py-3 rounded-lg bg-[#5D1555] text-white hover:bg-[#4a1144] transition-colors font-medium"
                >
                  Next
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Step2() {
  return (
    <RegisterProvider>
      <Step2Inner />
    </RegisterProvider>
  );
}