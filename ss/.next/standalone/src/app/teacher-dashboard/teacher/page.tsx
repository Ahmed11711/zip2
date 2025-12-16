'use client';

import { ProgressCircle } from "@/components/dashboard/ProgressCircle";
import { StudentsTable } from "@/components/dashboard/StudentsTable";

// Mock data - would be replaced with API calls
const subjectsData = [
  { topic: "Math", score: 100, color: "#6B2D5C" },
  { topic: "Physics", score: 100, color: "#6B2D5C" },
  { topic: "English", score: 100, color: "#6B2D5C" },
  { topic: "History", score: 100, color: "#6B2D5C" },
  { topic: "Art", score: 100, color: "#6B2D5C" },
]

const monthlyData = [
  { month: "Jan", percentage: 40 },
  { month: "Feb", percentage: 85 },
  { month: "Mar", percentage: 30 },
  { month: "Apr", percentage: 35 },
  { month: "May", percentage: 60 },
  { month: "Jun", percentage: 80 },
  { month: "Jul", percentage: 95 },
  { month: "Aug", percentage: 50 },
  { month: "Sep", percentage: 25 },
  { month: "Oct", percentage: 30 },
  { month: "Nov", percentage: 40 },
  { month: "Dec", percentage: 35 },
]

const studentsData = [
  {
    id: "1",
    name: "Ahmed Ali",
    subject: "Math",
    time: "03:25",
    trialNumber: 200,
    finalDuration: "44 Min",
    finalResult: "17/20",
  },
  {
    id: "2",
    name: "Omar Salem",
    subject: "History",
    time: "08:05",
    trialNumber: 18,
    finalDuration: "15 Min",
    finalResult: "18/20",
  },
  {
    id: "3",
    name: "Abdulla Ali",
    subject: "Science",
    time: "11:20",
    trialNumber: 20,
    finalDuration: "20 Min",
    finalResult: "8/20",
  },
  {
    id: "4",
    name: "Mohammed Qadr",
    subject: "English",
    time: "12:08",
    trialNumber: 15,
    finalDuration: "22 Min",
    finalResult: "11/20",
  },
  {
    id: "5",
    name: "Asmaa Khaled",
    subject: "Math",
    time: "05:40",
    trialNumber: 22,
    finalDuration: "40 Min",
    finalResult: "20/20",
  },
  {
    id: "6",
    name: "Salma Ali",
    subject: "Math",
    time: "03:25",
    trialNumber: 44,
    finalDuration: "5 Min",
    finalResult: "2/20",
  },
  {
    id: "7",
    name: "Osama Ahmed",
    subject: "Art",
    time: "10:18",
    trialNumber: 17,
    finalDuration: "40 Min",
    finalResult: "20/20",
  },
]

// Metadata should be in a separate metadata.ts file or in layout.tsx for Next.js App Router
// Not exported here as this is a client component

export default function TeacherDashboardPage() {
  // In a real implementation, we would use a hook to fetch data from API
  // const { data, loading, error } = useDashboardStats();
  
  return (
    <div className="space-y-6">
      <h1 className="sr-only">Teacher Dashboard</h1>
      
      {/* Subject Progress */}
      <div className="grid grid-cols-5 gap-4 p-6 bg-white rounded-xl shadow-sm">
        {subjectsData.map((subject, index) => (
          <ProgressCircle
            key={index}
            topic={subject.topic}
            score={subject.score}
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
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Progress */}
        <div className="p-6 bg-white rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-[#2D2D2D]">Monthly Exams Progress</h3>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <select 
                  className="appearance-none bg-white border border-[#E5E5E5] rounded-lg px-3 py-1 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-[#6B2D5C]"
                  defaultValue="Science"
                  aria-label="Select subject"
                >
                  <option value="Science">Science</option>
                  <option value="Math">Math</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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
                {monthlyData.map((data) => {
                  const height = `${data.percentage}%`
                  
                  return (
                    <div key={data.month} className="flex flex-col items-center w-full">
                      <div 
                        className="w-6 rounded-t-md bg-gradient-to-b from-[#FF6B7A] to-[#FF9B7A]"
                        style={{ height }}
                        aria-label={`${data.month}: ${data.percentage}%`}
                      ></div>
                      <span className="mt-2 text-xs text-[#6B6B6B]">{data.month}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
          
          <div className="flex justify-between mt-8">
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center w-12 h-12 bg-[#F8F0F5] rounded-full">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="#6B2D5C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="#6B2D5C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="mt-2 text-lg font-semibold text-[#2D2D2D]">4700</span>
              <span className="text-sm text-[#6B6B6B]">Students</span>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center w-12 h-12 bg-[#F8F0F5] rounded-full">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M16 4H18C18.5304 4 19.0391 4.21071 19.4142 4.58579C19.7893 4.96086 20 5.46957 20 6V20C20 20.5304 19.7893 21.0391 19.4142 21.4142C19.0391 21.7893 18.5304 22 18 22H6C5.46957 22 4.96086 21.7893 4.58579 21.4142C4.21071 21.0391 4 20.5304 4 20V6C4 5.46957 4.21071 4.96086 4.58579 4.58579C4.96086 4.21071 5.46957 4 6 4H8" stroke="#6B2D5C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M15 2H9C8.44772 2 8 2.44772 8 3V5C8 5.55228 8.44772 6 9 6H15C15.5523 6 16 5.55228 16 5V3C16 2.44772 15.5523 2 15 2Z" stroke="#6B2D5C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="mt-2 text-lg font-semibold text-[#2D2D2D]">3500</span>
              <span className="text-sm text-[#6B6B6B]">Take Exams</span>
            </div>
          </div>
        </div>
        
        {/* Students Table */}
        <div className="lg:col-span-2">
          <StudentsTable students={studentsData} showViewAll={true} />
        </div>
      </div>
    </div>
  );
}