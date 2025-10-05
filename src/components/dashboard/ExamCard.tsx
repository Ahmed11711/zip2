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
      className={`rounded-2xl p-6 shadow-sm transition-all duration-300 hover:shadow-md relative overflow-hidden cursor-pointer 
        ${isSelected ? "bg-[#5D1555] text-white" : "bg-white text-[#1A1A1A]"}`}
    >
      <div className="space-y-3">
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
