"use client"

import React from 'react'

interface MonthlyProgressChartProps {
  data: {
    month: string
    percentage: number
  }[]
  subject?: string
}

export function MonthlyProgressChart({ data, subject = "Science" }: MonthlyProgressChartProps) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  
  return (
    <div className="p-6 bg-white rounded-xl shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-[#2D2D2D]">Monthly Exams Progress</h3>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <select 
              className="appearance-none bg-white border border-[#E5E5E5] rounded-lg px-3 py-1 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-[#6B2D5C]"
              defaultValue={subject}
            >
              <option value="Science">{subject}</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      <div className="relative h-48">
        <div className="absolute inset-0">
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-[#6B6B6B]">
            <span>100%</span>
            <span>80%</span>
            <span>60%</span>
            <span>40%</span>
            <span>20%</span>
            <span>0%</span>
          </div>
          
          {/* Chart bars */}
          <div className="absolute left-8 right-0 top-0 bottom-0 flex items-end justify-between">
            {months.map((month, index) => {
              const monthData = data.find(d => d.month === month) || { percentage: 0 }
              const height = `${monthData.percentage}%`
              
              return (
                <div key={month} className="flex flex-col items-center w-full">
                  <div 
                    className="w-6 rounded-t-md bg-gradient-to-b from-[#FF6B7A] to-[#FF9B7A]"
                    style={{ height }}
                  ></div>
                  <span className="mt-2 text-xs text-[#6B6B6B]">{month}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      
      <div className="flex justify-between mt-8">
        <div className="flex flex-col items-center">
          <div className="flex items-center justify-center w-12 h-12 bg-[#F8F0F5] rounded-full">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="#6B2D5C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="#6B2D5C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="mt-2 text-lg font-semibold text-[#2D2D2D]">4700</span>
          <span className="text-sm text-[#6B6B6B]">Students</span>
        </div>
        
        <div className="flex flex-col items-center">
          <div className="flex items-center justify-center w-12 h-12 bg-[#F8F0F5] rounded-full">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 4H18C18.5304 4 19.0391 4.21071 19.4142 4.58579C19.7893 4.96086 20 5.46957 20 6V20C20 20.5304 19.7893 21.0391 19.4142 21.4142C19.0391 21.7893 18.5304 22 18 22H6C5.46957 22 4.96086 21.7893 4.58579 21.4142C4.21071 21.0391 4 20.5304 4 20V6C4 5.46957 4.21071 4.96086 4.58579 4.58579C4.96086 4.21071 5.46957 4 6 4H8" stroke="#6B2D5C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M15 2H9C8.44772 2 8 2.44772 8 3V5C8 5.55228 8.44772 6 9 6H15C15.5523 6 16 5.55228 16 5V3C16 2.44772 15.5523 2 15 2Z" stroke="#6B2D5C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="mt-2 text-lg font-semibold text-[#2D2D2D]">3500</span>
          <span className="text-sm text-[#6B6B6B]">Take Exams</span>
        </div>
      </div>
    </div>
  )
}