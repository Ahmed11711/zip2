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
  { day: 'Mon', hours: 2.5 },
  { day: 'Tue', hours: 3.2 },
  { day: 'Wed', hours: 1.8 },
  { day: 'Thu', hours: 4.1 },
  { day: 'Fri', hours: 2.9 },
  { day: 'Sat', hours: 3.7 },
  { day: 'Sun', hours: 2.1 },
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
            <span className="text-sm text-muted-foreground">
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
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={weeklyProgressData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip formatter={(value) => [`${value} hours`, 'Study Time']} />
          <Bar dataKey="hours" fill="#6B2D5C" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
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
            <span className="font-medium">{subject.subject}</span>
            <span className="text-muted-foreground">
              {subject.completed}/{subject.total}
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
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

