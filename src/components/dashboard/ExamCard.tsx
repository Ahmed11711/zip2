interface ExamCardProps {
  subject: string
  score: number
  color: string
  textColor: string
  featured?: boolean
}

export function ExamCard({ subject, score, color, textColor, featured = false }: ExamCardProps) {
  return (
    <div
      className={`${color} rounded-2xl p-6 shadow-sm transition-all duration-300 hover:shadow-md relative overflow-hidden`}
    >
      {featured && (
        <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
          <svg
            className="w-4 h-4 text-white"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      )}

      <div className="space-y-3">
        <h3 className={`text-lg font-semibold ${featured ? "text-white" : textColor}`}>
          {subject}
        </h3>

        <div className={`text-3xl font-bold ${featured ? "text-white" : textColor}`}>
          {score}%
        </div>

        <div className="text-sm" style={{ color: "#707070" }}>
          Let’s continue practice
        </div>
      </div>
    </div>
  )
}
