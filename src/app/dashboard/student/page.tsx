import { TopNavigation, SideNavigation } from "@/components/layout/StudentNavigation"
import { Footer } from "@/components/layout/Footer"
import { ExamCard } from "@/components/dashboard/ExamCard"
import { ProgressCircle } from "@/components/dashboard/ProgressCircle"
import { SuccessRateChart } from "@/components/dashboard/success-rate-chart"
import { TrainingProgressChart } from "@/components/dashboard/training-progress-chart"
import { SubjectsByExamsChart } from "@/components/dashboard/subjects-by-exams-chart"

export default function DashboardPage() {
  const exams = [
    { subject: "Physics Exams", score: 47, color: "bg-white", textColor: "text-black" },
    { subject: "Math Exams", score: 75, color: "bg-[#5D1555]", textColor: "text-white", featured: true },
    { subject: "History Exams", score: 12, color: "bg-white", textColor: "text-black" },
    { subject: "Art Exams", score: 11, color: "bg-white", textColor: "text-black" },
    { subject: "Math Exams", score: 75, color: "bg-white", textColor: "text-black" },
  ]

  const topicProgress = [
    { topic: "Algebra", score: 95, color: "#6B2D5C" },
    { topic: "Geometry", score: 92, color: "#6B2D5C" },
    { topic: "Algebra", score: 75, color: "#8B3D7C" }, 
    { topic: "Trigonometry", score: 90, color: "#6B2D5C" },
    { topic: "Calculus", score: 99, color: "#6B2D5C" },
    { topic: "Statistics", score: 80, color: "#8B3D7C" },
    { topic: "Probability", score: 85, color: "#6B2D5C" },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F3F0]">

      <div className="flex flex-1">

        <main className="flex-1 p-8">
          <div className="max-w-[1400px] mx-auto space-y-8">
            {/* Exam Cards */}
            <div className="grid grid-cols-5 gap-4">
              {exams.map((exam, index) => (
                <ExamCard key={index} {...exam} />
              ))}
            </div>

            {/* Topic Progress Circles */}
            <div className="grid grid-cols-7 gap-4">
              {topicProgress.map((topic, index) => (
                <ProgressCircle key={index} {...topic} />
              ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-2 gap-6">
              {/* Success Rate */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-[#1A1A1A] mb-6">Success Rate</h2>
                <SuccessRateChart />
              </div>

              {/* Training Progress */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-[#1A1A1A]">Training Progress</h2>
                  <div className="flex items-center gap-2">
                    <select className="text-sm text-[#6B6B6B] border border-[#E5E3E0] rounded-lg px-3 py-1">
                      <option>Last Week</option>
                      <option>Last Month</option>
                    </select>
                    <select className="text-sm text-[#6B6B6B] border border-[#E5E3E0] rounded-lg px-3 py-1">
                      <option>All Subjects</option>
                      <option>Math</option>
                      <option>Physics</option>
                    </select>
                  </div>
                </div>
                <TrainingProgressChart />
              </div>
            </div>

            {/* Subjects by Exams */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-[#1A1A1A] mb-6">Subjects by Exams</h2>
              <SubjectsByExamsChart />
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  )
}
