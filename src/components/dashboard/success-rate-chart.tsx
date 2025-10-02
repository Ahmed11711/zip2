"use client"

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Excellent', value: 40, color: '#FF6B7A' },
  { name: 'Good', value: 30, color: '#FFB3BA' },
  { name: 'Average', value: 20, color: '#FFD1D5' },
  { name: 'Bad', value: 10, color: '#FFF0F1' },
]

export function SuccessRateChart() {
  return (
    <div className="space-y-6">
      <div className="relative h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-[#1A1A1A]">100%</div>
            <div className="text-sm text-[#6B6B6B]">Exams Recorded</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-[#6B6B6B]">
              {item.name} {item.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}