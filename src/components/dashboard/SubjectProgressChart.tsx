"use client"

import React from 'react'
import { ProgressCircle } from './ProgressCircle'

interface SubjectProgressChartProps {
  subjects: {
    name: string
    percentage: number
    color: string
  }[]
}

export function SubjectProgressChart({ subjects }: SubjectProgressChartProps) {
  return (
    <div className="grid grid-cols-5 gap-4 p-6 bg-white rounded-xl shadow-sm">
      {subjects.map((subject) => (
        <ProgressCircle
          key={subject.name}
          topic={subject.name}
          score={subject.percentage}
          color={subject.color}
        />
      ))}
      <div className="flex items-center justify-center col-span-5 mt-4 space-x-6">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-[#6B2D5C]"></div>
          <span className="text-xs text-[#6B6B6B]">Completed Exams</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-[#FF6B7A]"></div>
          <span className="text-xs text-[#6B6B6B]">Pending Exams</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-[#F0E6EE]"></div>
          <span className="text-xs text-[#6B6B6B]">Retakes</span>
        </div>
      </div>
    </div>
  )
}