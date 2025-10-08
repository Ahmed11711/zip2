'use client';

import { useState } from "react";
import { Poppins, PT_Serif_Caption } from 'next/font/google';
import { TopNavigation, SideNavigation } from "@/components/layout/StudentNavigation";
import { Footer } from "@/components/layout/Footer";
import { ExamCard } from "@/components/dashboard/ExamCard";
import { ProgressCircle } from "@/components/dashboard/ProgressCircle";
import { SuccessRateChart } from "@/components/dashboard/success-rate-chart";
import { TrainingProgressChart } from "@/components/dashboard/training-progress-chart";
import { SubjectsByExamsChart } from "@/components/dashboard/subjects-by-exams-chart";
import { studentService } from "@/services/students";

// Font configuration
const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
});

const ptSerifCaption = PT_Serif_Caption({
  weight: ['400'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-pt-serif-caption',
});

export default function DashboardPage() {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [showRegistrationForm, setShowRegistrationForm] = useState(true);
  const [formData, setFormData] = useState({
    first_name: "esraa",
    last_name: "akl",
    email: "karimaql30@gmail.com",
    password: "",
    confirm_password: "",
    role: "student",
    student_type: "directorate",
    educational_stage: "primary",
    subject_ids: [""],
    school_name: "",
    contact_email: "",
    plan: "starter"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSelect = (subject: string) => {
    setSelectedSubject(subject);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      // Structure the payload according to the API schema
      const payload = {
        email: formData.email,
        password: formData.password,
        confirm_password: formData.confirm_password,
        first_name: formData.first_name,
        last_name: formData.last_name,
        role: formData.role,
        student_type: formData.student_type,
        educational_stage: formData.educational_stage,
        subject_ids: formData.subject_ids,
        school_name: formData.school_name,
        contact_email: formData.contact_email || formData.email,
        plan: formData.plan
      };

      // Send the registration data using the student service
      const response = await studentService.register(payload);
      
      if (response.status === 200 || response.status === 201) {
        // Registration successful, hide the form
        setShowRegistrationForm(false);
      } else {
        // Handle other status codes
        setError("Registration failed. Please try again.");
      }
    } catch (err: any) {
      console.error("Registration error:", err);
      // Display the error message from the API if available
      setError(err.message || "An error occurred during registration. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const exams = [
    { subject: "Physics Exams", score: 47 },
    { subject: "Math Exams", score: 75 },
    { subject: "History Exams", score: 12 },
    { subject: "Art Exams", score: 11 },
  ];

  const topicProgress = [
    { topic: "Algebra", score: 95, color: "#6B2D5C" },
    { topic: "Geometry", score: 92, color: "#6B2D5C" },
    { topic: "Trigonometry", score: 90, color: "#6B2D5C" },
    { topic: "Calculus", score: 99, color: "#6B2D5C" },
    { topic: "Trigonometry", score: 60, color: "#6B2D5C" },
    { topic: "Calculus", score: 79, color: "#6B2D5C" },
  ];

  return (
    <div className={`${poppins.variable} ${ptSerifCaption.variable} ${poppins.className} min-h-screen flex flex-col bg-[#F5F3F0]`}>
      <main className="flex-1 p-4 lg:p-8">
        {showRegistrationForm ? (
          <div className="max-w-[800px] mx-auto bg-white rounded-2xl p-6 shadow-sm">
            <h1 className="text-2xl lg:text-3xl font-bold text-[#1A1A1A] mb-4 font-poppins text-center">
              Create Student Account
            </h1>
            
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label htmlFor="first_name" className="block text-sm font-medium text-gray-700 mb-1">
                    First name
                  </label>
                  <input
                    type="text"
                    id="first_name"
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5D1555]"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="last_name" className="block text-sm font-medium text-gray-700 mb-1">
                    Last name
                  </label>
                  <input
                    type="text"
                    id="last_name"
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5D1555]"
                    required
                  />
                </div>
              </div>
              
              <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5D1555]"
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5D1555]"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="confirm_password" className="block text-sm font-medium text-gray-700 mb-1">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    id="confirm_password"
                    name="confirm_password"
                    value={formData.confirm_password}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5D1555]"
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label htmlFor="educational_stage" className="block text-sm font-medium text-gray-700 mb-1">
                    Educational Stage
                  </label>
                  <select
                    id="educational_stage"
                    name="educational_stage"
                    value={formData.educational_stage}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5D1555]"
                    required
                  >
                    <option value="primary">Primary</option>
                    <option value="preparatory">Preparatory</option>
                    <option value="secondary">Secondary</option>
                    <option value="university">University</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="school_name" className="block text-sm font-medium text-gray-700 mb-1">
                    School Name
                  </label>
                  <input
                    type="text"
                    id="school_name"
                    name="school_name"
                    value={formData.school_name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5D1555]"
                  />
                </div>
              </div>
              
              <div className="flex justify-end mt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-[#5D1555] text-white rounded-lg hover:bg-[#4a1144] transition-colors font-medium disabled:opacity-70"
                >
                  {isSubmitting ? "Creating Account..." : "Create Account"}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="max-w-[1400px] mx-auto space-y-6 lg:space-y-8">
            {/* Header Section */}
            <div className="mb-4 lg:mb-6">
              <h1 className="text-2xl lg:text-3xl font-bold text-[#1A1A1A] mb-2 font-poppins">
                Welcome Back, Student!
              </h1>
              <p className="text-gray-600 font-poppins text-sm lg:text-base">
                Track your progress and continue learning
              </p>
            </div>

            {/* Exam Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
              {exams.map((exam) => (
                <ExamCard
                  key={exam.subject}
                  subject={exam.subject}
                  score={exam.score}
                  isSelected={selectedSubject === exam.subject}
                  onSelect={() => handleSelect(exam.subject)}
                />
              ))}
            </div>

            {/* Topic Performance */}
            <div className="bg-white rounded-2xl p-4 lg:p-6 shadow-sm">
              <h2 className="text-lg lg:text-xl font-semibold text-[#1A1A1A] mb-4 font-poppins">
                Topic Performance
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-3 lg:gap-4">
                {topicProgress.map((topic, index) => (
                  <ProgressCircle key={index} {...topic} />
                ))}
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6">
              {/* Success Rate Chart Card */}
              <div className="bg-white rounded-2xl p-4 lg:p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-[#1A1A1A] mb-4 lg:mb-6 font-poppins">
                  Success Rate
                </h2>
                <div className="w-full h-[300px] lg:h-[350px]">
                  <SuccessRateChart />
                </div>
              </div>

              {/* Training Progress Chart Card */}
              <div className="bg-white rounded-2xl p-4 lg:p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-[#1A1A1A] mb-4 lg:mb-6 font-poppins">
                  Training Progress
                </h2>
                <div className="w-full h-[300px] lg:h-[350px]">
                  <TrainingProgressChart />
                </div>
              </div>
            </div>

            {/* Subjects by Exams Chart */}
            <div className="bg-white rounded-2xl p-4 lg:p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-[#1A1A1A] mb-4 lg:mb-6 font-poppins">
                Subjects by Exams
              </h2>
              <div className="w-full h-[300px] lg:h-[350px]">
                <SubjectsByExamsChart />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}