"use client"

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'

const data = [
  { day: 'Sun', progress: 20 },
  { day: 'Mon', progress: 45 },
  { day: 'Tue', progress: 80 },
  { day: 'Wed', progress: 94 },
  { day: 'Thu', progress: 60 },
  { day: 'Fri', progress: 75 },
  { day: 'Sat', progress: 40 },
]

export function TrainingProgressChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <XAxis 
            dataKey="day" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#6B6B6B' }}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#6B6B6B' }}
            tickFormatter={(value) => `${value}%`}
            domain={[0, 100]}
          />
          <Tooltip 
            formatter={(value) => [`${value}%`, 'Progress']}
            labelStyle={{ color: '#2D2D2D' }}
            contentStyle={{ 
              backgroundColor: 'white',
              border: '1px solid #E5E3E0',
              borderRadius: '8px',
              fontSize: '12px'
            }}
          />
          <Bar 
            dataKey="progress" 
            fill="url(#colorGradient)"
            radius={[4, 4, 0, 0]}
          />
          <defs>
            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF6B7A" />
              <stop offset="100%" stopColor="#FFB3BA" />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}