interface CircularProgressProps {
  percentage: number
  size?: number
  strokeWidth?: number
  title: string
  className?: string
}

export function CircularProgress({ 
  percentage, 
  size = 120, 
  strokeWidth = 8, 
  title,
  className = ""
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  const getColor = () => {
    return "#6B2D5C" // Always use primary purple
  }

  return (
    <div className={`flex flex-col items-center space-y-2 ${className}`}>
      <div className="relative">
        <svg
          width={size}
          height={size}
          className="transform -rotate-90"
        >
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#e5e7eb"
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={getColor()}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-300 ease-in-out"
          />
        </svg>
        {/* Percentage text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-semibold text-[#FF6B7A]">
            {percentage}%
          </span>
        </div>
      </div>
      <h3 className="text-sm font-medium text-center text-[#6B6B6B]">
        {title}
      </h3>
    </div>
  )
}
