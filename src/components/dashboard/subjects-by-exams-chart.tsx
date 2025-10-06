"use client"

const subjects = [
  { name: 'Science', completed: 75, pending: 25 },
  { name: 'Math', completed: 85, pending: 15 },
  { name: 'History', completed: 60, pending: 40 },
  { name: 'English', completed: 90, pending: 10 },
  { name: 'Art', completed: 45, pending: 55 },
]

export function SubjectsByExamsChart() {
  return (
    <div className="space-y-4">
      {subjects.map((subject) => (
        <div key={subject.name} className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#1A1A1A]">{subject.name}</span>
            <span className="text-sm text-[#6B6B6B]">
              {subject.completed}% completed
            </span>
          </div>
          <div className="w-full bg-[#F5F3F0] rounded-full h-2">
            <div 
              className="bg-[#A453DC] h-2 rounded-full transition-all duration-300"
              style={{ width: `${subject.completed}%` }}
            />
          </div>
        </div>
      ))}
      
      <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t border-[#E5E3E0]">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-[#6B2D5C] rounded-full" />
          <span className="text-sm text-[#6B6B6B]">Exams Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-[#A453DC] rounded-full" />
          <span className="text-sm text-[#6B6B6B]">Exams Pending</span>
        </div>
      </div>
    </div>
  )
}