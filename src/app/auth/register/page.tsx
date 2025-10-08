"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Swal from "sweetalert2";
import { RegisterProvider, useRegister } from "../RegisterContext";
import { useState } from "react";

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

const userTypeSchema = z.object({
  role: z.enum(["teacher", "student", "school"]).default("student"),
  student_type: z.enum(["directorate", "individual"]).optional(),
}).refine((data) => {
  if (data.role === "student") {
    return data.student_type !== undefined;
  }
  return true;
}, {
  message: "Please select a student type",
  path: ["student_type"],
});

type UserTypeForm = z.infer<typeof userTypeSchema>;

function Step1Inner() {
  const router = useRouter();
  const { data, setData } = useRegister();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<UserTypeForm>({
    resolver: zodResolver(userTypeSchema),
    defaultValues: { 
      role: data.role as any, 
      student_type: data.student_type as any 
    },
  });

  const onSubmit = (values: UserTypeForm) => {
    setData(values);
    router.push("/auth/register/step-2");
  };

  const role = watch("role");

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
      <div 
        className="absolute inset-0"
        style={{ 
          backgroundColor: '#606060CC' // #606060 with 80% opacity (CC = 80% in hex)
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        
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

              {/* Progress Steps - Matching Step 2 style */}
              <div className="flex justify-center mb-6">
                <div className="flex items-center space-x-2 md:space-x-4">
                  {/* Step 1 */}
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-[#5D1555] text-white flex items-center justify-center text-sm font-medium">
                      1
                    </div>
                    <span className="ml-2 text-sm font-medium text-gray-900">User Type</span>
                  </div>
                  
                  {/* Connector 1 */}
                  <div className="w-6 h-0.5 bg-gray-300"></div>
                  
                  {/* Step 2 */}
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-sm font-medium">
                      2
                    </div>
                    <span className="ml-2 text-sm font-medium text-gray-500">Account Information</span>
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
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                {/* User Type Section */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    User Type Section
                  </label>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Teacher Option */}
                      <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-[#5D1555] hover:bg-purple-50 transition-colors">
                        <input 
                          type="radio" 
                          value="teacher" 
                          {...register("role")}
                          className="w-4 h-4 text-[#5D1555] border-gray-300 focus:ring-[#5D1555]"
                        />
                        <span className="ml-3 text-gray-700 font-medium">I am a Teacher</span>
                      </label>

                      {/* Student Option */}
                      <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-[#5D1555] hover:bg-purple-50 transition-colors">
                        <input 
                          type="radio" 
                          value="student" 
                          {...register("role")}
                          className="w-4 h-4 text-[#5D1555] border-gray-300 focus:ring-[#5D1555]"
                        />
                        <span className="ml-3 text-gray-700 font-medium">I am a Student</span>
                      </label>

                      {/* School Option */}
                      <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-[#5D1555] hover:bg-purple-50 transition-colors">
                        <input 
                          type="radio" 
                          value="school" 
                          {...register("role")}
                          className="w-4 h-4 text-[#5D1555] border-gray-300 focus:ring-[#5D1555]"
                        />
                        <span className="ml-3 text-gray-700 font-medium">I am a School</span>
                      </label>
                    </div>
                    
                    {errors.role && (
                      <p className="text-red-600 text-sm mt-2">{errors.role.message}</p>
                    )}
                  </div>
                </div>

                {/* Student Type Section */}
                {role === "student" && (
                  <div className="border-t border-gray-200 pt-6">
                    <label className="block text-sm font-medium text-gray-700 mb-4">
                      Student Type
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-[#5D1555] hover:bg-purple-50 transition-colors">
                        <input 
                          type="radio" 
                          id="dir" 
                          value="directorate" 
                          {...register("student_type")}
                          className="w-4 h-4 text-[#5D1555] border-gray-300 focus:ring-[#5D1555]"
                        />
                        <span className="ml-3 text-gray-700 font-medium">Student from Directorate</span>
                      </label>

                      <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-[#5D1555] hover:bg-purple-50 transition-colors">
                        <input 
                          type="radio" 
                          id="ind" 
                          value="individual" 
                          {...register("student_type")}
                          className="w-4 h-4 text-[#5D1555] border-gray-300 focus:ring-[#5D1555]"
                        />
                        <span className="ml-3 text-gray-700 font-medium">Individual Student</span>
                      </label>
                    </div>
                    {errors.student_type && (
                      <p className="text-red-600 text-sm mt-2">{errors.student_type.message}</p>
                    )}
                  </div>
                )}

                {/* Navigation Button */}
                <div className="flex justify-end pt-6 border-t border-gray-200">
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
    </div>
  );
}

export default function Step1() {
  return (
    <RegisterProvider>
      <Step1Inner />
    </RegisterProvider>
  );
}