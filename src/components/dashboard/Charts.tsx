"use client"

import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

// Success Rate Donut Chart Data
const successRateData = [
  { name: 'Excellent', value: 40, color: '#10b981' },
  { name: 'Good', value: 30, color: '#3b82f6' },
  { name: 'Average', value: 20, color: '#f59e0b' },
  { name: 'Bad', value: 10, color: '#ef4444' },
]

// Weekly Training Progress Data
const weeklyProgressData = [
  { day: 'Sun', hours: 2.1 },
  { day: 'Mon', hours: 2.5 },
  { day: 'Tue', hours: 3.2 },
  { day: 'Wed', hours: 4.1 },
  { day: 'Thu', hours: 2.9 },
  { day: 'Fri', hours: 3.7 },
  { day: 'Sat', hours: 2.1 },
]

// Subjects by Exams Data
const subjectsExamsData = [
  { subject: 'Math', completed: 8, pending: 3 },
  { subject: 'English', completed: 6, pending: 2 },
  { subject: 'Science', completed: 5, pending: 4 },
  { subject: 'History', completed: 4, pending: 1 },
]

export function SuccessRateChart() {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={successRateData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={2}
            dataKey="value"
          >
            {successRateData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex justify-center mt-4 space-x-4">
        {successRateData.map((item) => (
          <div key={item.name} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-[#707070] font-poppins">
              {item.name} ({item.value}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function WeeklyProgressChart() {
  return (
    <div className="w-full h-64 relative">
      {/* Y-axis labels */}
      <div className="absolute left-0 top-0 h-full flex flex-col justify-between items-end pr-2 pt-8 pb-8">
        {['100%', '80%', '60%', '40%', '20%', '0%'].map((label, index) => (
          <span key={label} className="text-[16px] text-[#707070] font-poppins font-normal">
            {label}
          </span>
        ))}
      </div>

      {/* Main chart container */}
      <div className="ml-12 h-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={weeklyProgressData}
            margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
            barSize={56}
          >
            {/* Horizontal grid lines */}
            <CartesianGrid 
              horizontal={true} 
              vertical={false}
              stroke="#D9D9D9"
              strokeDasharray="3 3"
            />
            
            {/* X-axis with day labels */}
            <XAxis 
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#707070', fontSize: 16, fontFamily: 'Poppins', fontWeight: 400 }}
              interval={0}
            />
            
            {/* Y-axis hidden since we have custom labels */}
            <YAxis hide={true} domain={[0, 5]} />
            
            {/* Bars with specific colors from your design */}
            <Bar 
              dataKey="hours" 
              radius={[50, 50, 0, 0]}
            >
              {weeklyProgressData.map((entry, index) => {
                // Assign specific colors based on your design
                let fillColor = "#FFFFFF"; // Default white
                if (entry.day === 'Tue') fillColor = "#FFC6CD";
                if (entry.day === 'Wed') fillColor = "#F1566A";
                if (entry.day === 'Thu') fillColor = "#FF5268";
                
                return <Cell key={`cell-${index}`} fill={fillColor} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Tooltip indicator for Wednesday (94%) */}
      <div className="absolute left-1/2 transform -translate-x-1/2 -top-2 flex flex-col items-center">
        <div className="bg-[#F1566A] rounded-full px-3 py-1 mb-1">
          <span className="text-white text-[14px] font-poppins font-normal">94%</span>
        </div>
        <div className="w-3 h-3 bg-[#F1566A] transform rotate-45"></div>
      </div>
    </div>
  )
}

export function SubjectsExamsChart() {
  const chartData = subjectsExamsData.map(item => ({
    ...item,
    total: item.completed + item.pending
  }))

  return (
    <div className="space-y-4">
      {chartData.map((subject) => (
        <div key={subject.subject} className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="font-medium font-poppins">{subject.subject}</span>
            <span className="text-[#707070] font-poppins">
              {subject.completed}/{subject.total}
            </span>
          </div>
          <div className="w-full bg-[#E5E3E0] rounded-full h-2">
            <div 
              className="bg-[#F1566A] h-2 rounded-full transition-all duration-300"
              style={{ 
                width: `${(subject.completed / subject.total) * 100}%` 
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
