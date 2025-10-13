"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Clock } from "lucide-react"

interface SubjectProgress {
  name: string
  score: number
  total: number
}

const subjects: SubjectProgress[] = [
  { name: "Algebra", score: 3, total: 5 },
  { name: "Geometry", score: 4, total: 5 },
  { name: "Trigonometry", score: 5, total: 5 },
  { name: "Calculus", score: 4, total: 5 },
]

export default function PreviousExamsPage() {
  const [elapsedTime] = useState("04:02:00")

  const getProgressPercentage = (score: number, total: number) => {
    return (score / total) * 100
  }

  return (
    <main className="min-h-screen bg-neutral-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Main Exam Card */}
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="flex flex-col md:grid md:grid-cols-3 items-center pb-12 gap-4 md:gap-0 mb-8 md:mb-12 px-4 md:px-8 pt-6 md:pt-10">
            {/* Elapsed Time - Left */}
            <div className="flex items-center space-x-3 justify-center md:justify-start">
              <Clock className="w-6 h-6 md:w-8 md:h-8 text-[#5D1555]" />
              <div>
                <p className="text-xs md:text-sm text-[#5D1555]">Elapsed Time</p>
                <p className="text-xl md:text-xl font-bold text-[#5D1555]">{elapsedTime}</p>
              </div>
            </div>

            {/* Title - Center */}
            <div className="text-center">
              <h1 className="text-2xl md:text-2xl font-bold text-neutral-800 mb-1">Mathematics</h1>
              <p className="text-base md:text-xl text-neutral-500">Paper 1</p>
            </div>

            {/* Empty space for balance - Right */}
            <div></div>
          </div>

          {/* Circular Progress Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-8 mb-12 md:mb-16 px-6 md:px-12">
            {subjects.map((subject) => {
              const percentage = getProgressPercentage(subject.score, subject.total)
              const circumference = 2 * Math.PI * 70
              const strokeDashoffset = circumference - (percentage / 100) * circumference

              return (
                <div key={subject.name} className="flex flex-col items-center">
                  <h3 className="text-base md:text-lg font-semibold text-neutral-700 mb-4">{subject.name}</h3>
                  <div className="relative w-32 h-32 md:w-40 md:h-40">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
                      {/* Background circle */}
                      <circle cx="80" cy="80" r="70" fill="none" stroke="#e5e7eb" strokeWidth="12" />
                      {/* Progress circle */}
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        fill="none"
                        stroke="#6b1f6b"
                        strokeWidth="12"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        className="transition-all duration-500"
                      />
                    </svg>
                    {/* Score text */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl md:text-3xl font-bold text-[#5D1555]">
                        {subject.score}/{subject.total}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Action Button */}
          <div className="flex justify-center px-6 md:px-12 pb-8 md:pb-16">
            <Button
              className="bg-purple-800 hover:bg-purple-900 text-white px-8 py-4 md:px-12 md:py-6 text-base md:text-lg font-semibold rounded-lg w-full sm:w-auto"
              size="lg"
            >
              Go to Question And Answer
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}