


"use client"

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Excellent', value: 40, color: '#FF6B7A' },
  { name: 'Good', value: 30, color: '#FF4D5E' },
  { name: 'Average', value: 20, color: '#FFACB3' },
  { name: 'Bad', value: 10, color: '#FFE5E8' },
]

export function SuccessRateChart() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="flex flex-row items-center justify-center gap-6 sm:gap-8 md:gap-12 w-full px-4">
        {/* Chart Container */}
        <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 flex-shrink-0">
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
              outerRadius={105}
              paddingAngle={1.5}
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
          
          {/* Center Text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <div className="text-3xl sm:text-xl md:text-3xl font-bold text-gray-900">100%</div>
              <div className="text-xs sm:text-sm text-gray-500 mt-1">Exams Recorded</div>
            </div>
          </div>
        </div>

        {/* Legend - Always visible next to chart */}
        <div className="flex flex-col gap-3 sm:gap-4">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-2 sm:gap-3">
              <div 
                className="w-3 h-3 sm:w-4 sm:h-4 rounded-full flex-shrink-0" 
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm sm:text-base text-gray-900">
                {item.name}: {item.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}