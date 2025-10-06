"use client"

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell, CartesianGrid } from 'recharts'
import { useState, useRef, useEffect } from 'react'

const data = [
  { day: 'Sun', progress: 20 },
  { day: 'Mon', progress: 45 },
  { day: 'Tue', progress: 80 },
  { day: 'Wed', progress: 94 },
  { day: 'Thu', progress: 60 },
  { day: 'Fri', progress: 75 },
  { day: 'Sat', progress: 40 },
]

// Custom curved bar shape
const CurvedBar = (props: any) => {
  const { fill, x, y, width, height } = props;
  const radius = 18;
  
  const path = `
    M${x},${y + height - radius}
    Q${x},${y + height} ${x + radius},${y + height}
    L${x + width - radius},${y + height}
    Q${x + width},${y + height} ${x + width},${y + height - radius}
    L${x + width},${y + radius}
    Q${x + width},${y} ${x + width - radius},${y}
    L${x + radius},${y}
    Q${x},${y} ${x},${y + radius}
    Z
  `;

  return <path d={path} fill={fill} />;
};

// Enhanced Filter Select Component
const FilterSelect = ({ value, onChange, options, placeholder, ariaLabel }: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
  ariaLabel: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (option: string) => {
    onChange(option);
    setIsOpen(false);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const selectedOption = value || placeholder;

  return (
    <div 
      ref={dropdownRef}
      className="relative min-w-[140px] text-sm"
    >
      {/* Custom Dropdown Trigger */}
      <div 
        onClick={toggleDropdown}
        className="flex items-center justify-between px-4 py-3 gap-2 border border-[#EBE7E7] rounded-[50px] cursor-pointer bg-white hover:border-[#D1CECE] transition-colors duration-200"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
      >
        <span className={`text-[13px] font-poppins font-normal truncate ${
          value ? 'text-black' : 'text-gray-500'
        }`}>
          {selectedOption}
        </span>
        
        {/* Animated Chevron Icon */}
        <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path 
              d="M3 4.5L6 7.5L9 4.5" 
              stroke="#555555" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-[#EBE7E7] rounded-2xl shadow-lg z-50 max-h-60 overflow-y-auto">
          <div className="py-2">
            {/* Placeholder option */}
            <div
              onClick={() => handleSelect('')}
              className={`px-4 py-3 cursor-pointer transition-colors duration-150 hover:bg-gray-50 ${
                !value ? 'bg-gray-50 text-[#F1566A]' : 'text-gray-700'
              }`}
            >
              <span className="text-[13px] font-poppins font-normal">
                {placeholder}
              </span>
            </div>

            {/* Options list */}
            {options.map((option, index) => (
              <div
                key={option}
                onClick={() => handleSelect(option)}
                className={`px-4 py-3 cursor-pointer transition-colors duration-150 hover:bg-purple ${
                  value === option 
                    ? 'bg-[#FFF5F6] text-[#F1566A]' 
                    : 'text-gray-700'
                } ${index !== options.length - 1 ? 'border-b border-gray-100' : ''}`}
              >
                <span className="text-[13px] font-poppins font-normal">
                  {option}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export function TrainingProgressChart() {
  const [filters, setFilters] = useState({
    period: 'Last Week',
    subject: 'All Subjects'
  });

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const periodOptions = [ 'Last Month', 'Last 3 Months', 'Last 6 Months', 'This Year'];
  const subjectOptions = [ 'Mathematics', 'Science', 'English', 'History', 'Physics'];

  const maxProgress = Math.max(...data.map(item => item.progress));

  const getBarColor = (progress: number, day: string) => {
    if (day === 'Tue') return '#FFC6CD';
    if (day === 'Wed') return '#F1566A';
    if (day === 'Thu') return '#FF5268';
    if (progress >= 80) return '#F1566A';
    if (progress >= 60) return '#FF92A0';
    if (progress >= 40) return '#FFC9D0';
    return '#FFECEE';
  };

  return (
    <div className="w-full h-full flex flex-col">
      {/* Filter Bar */}
      <div className="flex justify-end items-center gap-2 mb-4">
        <FilterSelect
          value={filters.period}
          onChange={(value) => handleFilterChange('period', value)}
          options={periodOptions}
          placeholder="Last Week"
          ariaLabel="Filter by time period"
        />
        
        <FilterSelect
          value={filters.subject}
          onChange={(value) => handleFilterChange('subject', value)}
          options={subjectOptions}
          placeholder="All Subjects"
          ariaLabel="Filter by subject"
        />
      </div>

      {/* Chart Container */}
      <div className="flex-1 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={data} 
            margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
            barSize={32}
          >
            <CartesianGrid 
              horizontal={true} 
              vertical={false}
              stroke="#D9D9D9"
              strokeDasharray="3 3"
            />
            <XAxis 
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#707070', fontSize: 12, fontFamily: 'Poppins', fontWeight: 400 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: '#6B6B6B', fontFamily: 'Poppins' }}
              tickFormatter={(value) => `${value}%`}
              domain={[0, 100]}
            />
            <Tooltip 
              formatter={(value) => [`${value}%`, 'Progress']}
              labelStyle={{ color: '#2D2D2D', fontFamily: 'Poppins' }}
              contentStyle={{ 
                backgroundColor: 'white',
                border: '1px solid #E5E3E0',
                borderRadius: '8px',
                fontSize: '12px',
                fontFamily: 'Poppins'
              }}
            />
            <Bar 
              dataKey="progress" 
              shape={<CurvedBar />}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={getBarColor(entry.progress, entry.day)}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Percentage indicator */}
      <div className="absolute left-1/2 transform -translate-x-1/2 -top-2 flex flex-col items-center">
        <div className="bg-[#F1566A] rounded-full px-2 py-1 mb-1">
          <span className="text-white text-[12px] font-poppins font-normal">
            {maxProgress}%
          </span>
        </div>
        <div className="w-2 h-2 bg-[#F1566A] transform rotate-45"></div>
      </div>
    </div>
  )
}