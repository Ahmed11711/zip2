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
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                {/* Replace with your actual logo image */}
                <div className="w-6 h-6 bg-[#5D1555] rounded-sm"></div>
              </div>
              <span className="text-2xl font-bold text-white">ASTAR</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Home Link */}
            <Link
              href="/"
              className="text-white hover:text-gray-200 transition-colors font-medium"
            >
              Home
            </Link>

            {/* Login Link */}
            <Link
              href="/auth/login"
              className="text-white hover:text-gray-200 transition-colors font-medium"
            >
              Login
            </Link>

            {/* Language Selector */}
            <div className="relative">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="appearance-none bg-transparent border-none text-white font-medium focus:outline-none focus:ring-0 cursor-pointer"
              >
                <option value="EN">EN</option>
                <option value="AR">AR</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-gray-200 transition-colors"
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
              <Link
                href="/"
                className="text-white hover:text-gray-200 transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/auth/login"
                className="text-white hover:text-gray-200 transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
              <div className="flex items-center space-x-2">
                <span className="text-white font-medium">Language:</span>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="bg-transparent border border-white/30 rounded px-2 py-1 text-white focus:outline-none focus:ring-1 focus:ring-white"
                >
                  <option value="EN">EN</option>
                  <option value="AR">AR</option>
                </select>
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