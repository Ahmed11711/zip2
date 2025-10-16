"use client"

import React from 'react'
import Link from 'next/link'
import { Eye } from 'lucide-react'

interface Student {
  id: string
  name: string
  subject: string
  time: string
  trialNumber: number
  finalDuration: string
  finalResult: string
}

interface StudentsTableProps {
  students: Student[]
  showViewAll?: boolean
}

export function StudentsTable({ students, showViewAll = false }: StudentsTableProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="flex items-center justify-between p-6 border-b border-[#E5E5E5]">
        <h3 className="text-lg font-semibold text-[#2D2D2D]">Students</h3>
        {showViewAll && (
          <Link 
            href="/teacher-dashboard/students" 
            className="px-4 py-2 text-sm font-medium text-white bg-[#FF6B7A] rounded-full hover:bg-[#FF5A6A] transition-colors"
          >
            View All Students
          </Link>
        )}
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#E5E5E5]">
              <th className="px-6 py-3 text-left text-xs font-medium text-[#6B6B6B] uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[#6B6B6B] uppercase tracking-wider">Subject</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[#6B6B6B] uppercase tracking-wider">Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[#6B6B6B] uppercase tracking-wider">Trial Number</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[#6B6B6B] uppercase tracking-wider">Final Duration</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[#6B6B6B] uppercase tracking-wider">Final Result</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[#6B6B6B] uppercase tracking-wider">View</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5E5]">
            {students.map((student) => {
              const scoreNum = parseInt(student.finalResult.split('/')[0])
              const totalNum = parseInt(student.finalResult.split('/')[1])
              const scorePercentage = (scoreNum / totalNum) * 100
              
              let resultClass = "bg-[#FFF4F4] text-[#FF6B7A]"
              if (scorePercentage >= 70) {
                resultClass = "bg-[#F0F9F0] text-[#4CAF50]"
              } else if (scorePercentage >= 50) {
                resultClass = "bg-[#FFF8E6] text-[#FF9800]"
              }
              
              return (
                <tr key={student.id} className="hover:bg-[#F8F0F5] transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[#2D2D2D]">{student.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6B6B6B]">{student.subject}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6B6B6B]">{student.time}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6B6B6B]">{student.trialNumber}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6B6B6B]">{student.finalDuration}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${resultClass}`}>
                      {student.finalResult}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6B6B6B]">
                    <Link 
                      href={`/teacher-dashboard/students/${student.id}`}
                      className="inline-flex items-center justify-center p-1 text-[#4CAF50] hover:text-[#3B8C3B] transition-colors"
                    >
                      <Eye className="w-5 h-5" />
                      <span className="ml-1">View</span>
                    </Link>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}