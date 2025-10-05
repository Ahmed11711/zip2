"use client"

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Excellent', value: 40, color: '#FF6B7A' },
  { name: 'Good', value: 30, color: '#FF8B96' },
  { name: 'Average', value: 20, color: '#FFACB3' },
  { name: 'Bad', value: 10, color: '#FFD1D5' },
]

export function SuccessRateChart({ subject }: { subject?: string }) {
  return (
    <div className="space-y-6">
      <div className="relative h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <defs>
              {/* Gradient definitions for curved effect */}
              <linearGradient id="excellentGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FF6B7A" />
                <stop offset="100%" stopColor="#FF5268" />
              </linearGradient>
              <linearGradient id="goodGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FF8B96" />
                <stop offset="100%" stopColor="#FF7A87" />
              </linearGradient>
              <linearGradient id="averageGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFACB3" />
                <stop offset="100%" stopColor="#FF9BA5" />
              </linearGradient>
              <linearGradient id="badGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFD1D5" />
                <stop offset="100%" stopColor="#FFC0C6" />
              </linearGradient>
            </defs>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={75}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={`url(#${entry.name.toLowerCase()}Gradient)`} 
                  cornerRadius={12}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-[#1A1A1A] font-pt-serif">100%</div>
            <div className="text-sm text-[#6B6B6B] font-poppins">Exams Recorded</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-2 font-poppins">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ background: `url(#${item.name.toLowerCase()}Gradient)`, backgroundColor: item.color }}
            />
            <span className="text-sm text-[#1A1A1A]">
              {item.name}: {item.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}