interface ExamCardProps {
  subject: string;
  score: number;
  isSelected: boolean;
  onSelect: () => void;
}

export function ExamCard({ subject, score, isSelected, onSelect }: ExamCardProps) {
  return (
    <div
      onClick={onSelect}
      className={`rounded-2xl p-6 shadow-sm transition-all duration-300 hover:shadow-md relative overflow-hidden cursor-pointer group
        ${isSelected ? "bg-[#5D1555] text-white" : "bg-white text-[#1A1A1A] border border-gray-100"}`}
    >
{/* Arrow Icon with Hover Effects */}
<div className={`absolute top-6 right-6 transition-all duration-300 w-12 h-12 rounded-full flex items-center justify-center ${
        isSelected 
          ? "bg-white text-[#5D1555]" 
          : "bg-[#5D1555] text-white group-hover:scale-110"
      }`}>
        <svg 
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M7 17L17 7M17 7H7M17 7V17" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="space-y-3 pr-10">
        <h3 className="text-lg font-semibold font-poppins">
          {subject}
        </h3>

        <div className="text-3xl font-bold font-pt-serif">
          {score}
        </div>

        <div className={`text-sm font-poppins ${isSelected ? "text-white/80" : "text-[#707070]"}`}>
          Let's continue practice
        </div>
      </div>
    </div>
  );
}
