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

  const handleSelect = (subject: string) => {
    setSelectedSubject(subject);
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
      </main>
    </div>
  );
}