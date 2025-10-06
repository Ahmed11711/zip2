"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from 'recharts'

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

// Different curved bar shapes
const CurvedBarShapes = {
  // Smooth top curve
  smooth: (props: any) => {
    const { fill, x, y, width, height } = props;
    const curve = 8;
    
    if (height < curve) {
      return <rect x={x} y={y} width={width} height={height} fill={fill} />;
    }

    const path = `
      M${x},${y + height}
      L${x},${y + curve}
      Q${x},${y} ${x + curve},${y}
      L${x + width - curve},${y}
      Q${x + width},${y} ${x + width},${y + curve}
      L${x + width},${y + height}
      Z
    `;

    return <path d={path} fill={fill} />;
  },

  // Rounded top corners only
  roundedTop: (props: any) => {
    const { fill, x, y, width, height } = props;
    const radius = 8;
    
    if (height < radius) {
      return <rect x={x} y={y} width={width} height={height} fill={fill} />;
    }

    const path = `
      M${x},${y + height}
      L${x},${y + radius}
      Q${x},${y} ${x + radius},${y}
      L${x + width - radius},${y}
      Q${x + width},${y} ${x + width},${y + radius}
      L${x + width},${y + height}
      Z
    `;

    return <path d={path} fill={fill} />;
  },

  // Wave-like curve
  wave: (props: any) => {
    const { fill, x, y, width, height } = props;
    const waveHeight = 6;
    
    if (height < waveHeight * 2) {
      return <rect x={x} y={y} width={width} height={height} fill={fill} />;
    }

    const path = `
      M${x},${y + height}
      L${x},${y + waveHeight}
      Q${x + width * 0.25},${y} ${x + width * 0.5},${y + waveHeight}
      Q${x + width * 0.75},${y + waveHeight * 2} ${x + width},${y + waveHeight}
      L${x + width},${y + height}
      Z
    `;

    return <path d={path} fill={fill} />;
  }
};

export function WeeklyProgressChart() {
  const maxHours = Math.max(...weeklyProgressData.map(d => d.hours));
  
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
            <YAxis hide={true} domain={[0, maxHours + 1]} />
            
            {/* Custom curved bars - choose the shape you prefer */}
            <Bar 
              dataKey="hours" 
              shape={CurvedBarShapes.roundedTop} // Change to .smooth or .wave for different effects
            >
              {weeklyProgressData.map((entry, index) => {
                let fillColor = "#FFFFFF";
                if (entry.day === 'Tue') fillColor = "#FFC6CD";
                if (entry.day === 'Wed') fillColor = "#F1566A";
                if (entry.day === 'Thu') fillColor = "#FF5268";
                
                return <Cell key={`cell-${index}`} fill={fillColor} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Tooltip indicator for Wednesday */}
      <div className="absolute left-1/2 transform -translate-x-1/2 -top-2 flex flex-col items-center">
        <div className="bg-[#F1566A] rounded-full px-3 py-1 mb-1">
          <span className="text-white text-[14px] font-poppins font-normal">
            {Math.round((weeklyProgressData[3].hours / maxHours) * 100)}%
          </span>
        </div>
        <div className="w-3 h-3 bg-[#F1566A] transform rotate-45"></div>
      </div>
    </div>
  )
}
