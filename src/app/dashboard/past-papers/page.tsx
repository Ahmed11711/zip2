"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button/index"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getScoreColor } from "@/lib/utils"
import { Search, Filter } from "lucide-react"

interface ExamResult {
  id: string
  examName: string
  year: number
  month: string
  version: string
  paperNumber: number
  finalResult: number
  totalQuestions: number
  completedAt: Date
  status: "completed" | "in-progress" | "failed"
}

const mockExamResults: ExamResult[] = [
  {
    id: "1",
    examName: "Mathematics Final",
    year: 2024,
    month: "January",
    version: "A",
    paperNumber: 1,
    finalResult: 92,
    totalQuestions: 100,
    completedAt: new Date("2024-01-15"),
    status: "completed",
  },
  {
    id: "2",
    examName: "English Literature",
    year: 2024,
    month: "January",
    version: "B",
    paperNumber: 2,
    finalResult: 78,
    totalQuestions: 100,
    completedAt: new Date("2024-01-14"),
    status: "completed",
  },
  {
    id: "3",
    examName: "Physics Mechanics",
    year: 2024,
    month: "January",
    version: "A",
    paperNumber: 1,
    finalResult: 65,
    totalQuestions: 100,
    completedAt: new Date("2024-01-12"),
    status: "completed",
  },
  {
    id: "4",
    examName: "Chemistry Organic",
    year: 2024,
    month: "December",
    version: "C",
    paperNumber: 3,
    finalResult: 45,
    totalQuestions: 80,
    completedAt: new Date("2023-12-20"),
    status: "failed",
  },
  {
    id: "5",
    examName: "Biology Genetics",
    year: 2023,
    month: "December",
    version: "A",
    paperNumber: 2,
    finalResult: 88,
    totalQuestions: 90,
    completedAt: new Date("2023-12-18"),
    status: "completed",
  },
]

export default function PastPapersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("date-desc")

  const filteredExams = mockExamResults
    .filter((exam) => {
      const matchesSearch = exam.examName.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = filterStatus === "all" || exam.status === filterStatus
      return matchesSearch && matchesStatus
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "date-desc":
          return b.completedAt.getTime() - a.completedAt.getTime()
        case "date-asc":
          return a.completedAt.getTime() - b.completedAt.getTime()
        case "score-desc":
          return b.finalResult - a.finalResult
        case "score-asc":
          return a.finalResult - b.finalResult
        default:
          return 0
      }
    })

  const getStatusBadge = (status: ExamResult["status"]) => {
    switch (status) {
      case "completed":
        return <Badge variant="success">Completed</Badge>
      case "in-progress":
        return <Badge variant="warning">In Progress</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
    }
  }

  const handleNewTrial = (examId: string) => {
    console.log(`Starting new trial for exam ${examId}`)
    // Navigate to exam interface
  }

  const handleShowPreviousAttempt = (examId: string) => {
    console.log(`Showing previous attempt for exam ${examId}`)
    // Navigate to exam results
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Past Papers</h1>
          <p className="text-muted-foreground">Review your exam history and performance</p>
        </div>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search exams..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date-desc">Date (Newest)</SelectItem>
                <SelectItem value="date-asc">Date (Oldest)</SelectItem>
                <SelectItem value="score-desc">Score (Highest)</SelectItem>
                <SelectItem value="score-asc">Score (Lowest)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Exam Results Table */}
      <Card>
        <CardHeader>
          <CardTitle>Exam Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium">Exam Name</th>
                  <th className="text-left py-3 px-4 font-medium">Year</th>
                  <th className="text-left py-3 px-4 font-medium">Month</th>
                  <th className="text-left py-3 px-4 font-medium">Version</th>
                  <th className="text-left py-3 px-4 font-medium">Paper #</th>
                  <th className="text-left py-3 px-4 font-medium">Final Result</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredExams.map((exam) => (
                  <tr key={exam.id} className="border-b hover:bg-muted/50">
                    <td className="py-3 px-4 font-medium">{exam.examName}</td>
                    <td className="py-3 px-4 text-muted-foreground">{exam.year}</td>
                    <td className="py-3 px-4 text-muted-foreground">{exam.month}</td>
                    <td className="py-3 px-4 text-muted-foreground">{exam.version}</td>
                    <td className="py-3 px-4 text-muted-foreground">{exam.paperNumber}</td>
                    <td className="py-3 px-4">
                      <span className={getScoreColor(exam.finalResult, exam.totalQuestions)}>
                        {exam.finalResult}%
                      </span>
                    </td>
                    <td className="py-3 px-4">{getStatusBadge(exam.status)}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleNewTrial(exam.id)}
                        >
                          New Trial
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleShowPreviousAttempt(exam.id)}
                        >
                          Show Previous
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredExams.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No exams found matching your criteria.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{mockExamResults.length}</div>
              <div className="text-sm text-muted-foreground">Total Exams</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {mockExamResults.filter(e => e.status === "completed").length}
              </div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">
                {Math.round(mockExamResults.reduce((acc, exam) => acc + exam.finalResult, 0) / mockExamResults.length)}%
              </div>
              <div className="text-sm text-muted-foreground">Average Score</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {Math.max(...mockExamResults.map(e => e.finalResult))}%
              </div>
              <div className="text-sm text-muted-foreground">Best Score</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}



