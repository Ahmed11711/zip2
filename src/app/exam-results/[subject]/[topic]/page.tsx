"use client"

import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button/index"
import { Badge } from "@/components/ui/badge"
import { CircularProgress } from "@/components/dashboard/CircularProgress"
import { formatTime, getScoreColor } from "@/lib/utils"
import { Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react"

interface SubjectResult {
  subject: string
  score: number
  totalQuestions: number
  percentage: number
  status: "excellent" | "good" | "average" | "poor"
}

interface ExamResult {
  totalScore: number
  totalQuestions: number
  totalPercentage: number
  timeElapsed: number
  completedAt: Date
  subjects: SubjectResult[]
}

const mockExamResult: ExamResult = {
  totalScore: 42,
  totalQuestions: 50,
  totalPercentage: 84,
  timeElapsed: 3600, // 1 hour in seconds
  completedAt: new Date(),
  subjects: [
    {
      subject: "Algebra",
      score: 3,
      totalQuestions: 5,
      percentage: 60,
      status: "average",
    },
    {
      subject: "Geometry",
      score: 4,
      totalQuestions: 5,
      percentage: 80,
      status: "good",
    },
    {
      subject: "Calculus",
      score: 5,
      totalQuestions: 5,
      percentage: 100,
      status: "excellent",
    },
    {
      subject: "Statistics",
      score: 4,
      totalQuestions: 5,
      percentage: 80,
      status: "good",
    },
  ],
}

export default function ExamResultsPage() {
  const params = useParams()
  const router = useRouter()
  const subject = params.subject as string
  const topic = params.topic as string

  const getStatusIcon = (status: SubjectResult["status"]) => {
    switch (status) {
      case "excellent":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "good":
        return <CheckCircle className="h-5 w-5 text-blue-500" />
      case "average":
        return <AlertCircle className="h-5 w-5 text-yellow-500" />
      case "poor":
        return <XCircle className="h-5 w-5 text-red-500" />
    }
  }

  const getStatusBadge = (status: SubjectResult["status"]) => {
    switch (status) {
      case "excellent":
        return <Badge variant="success">Excellent</Badge>
      case "good":
        return <Badge className="bg-blue-500 hover:bg-blue-600">Good</Badge>
      case "average":
        return <Badge variant="warning">Average</Badge>
      case "poor":
        return <Badge variant="destructive">Poor</Badge>
    }
  }

  const handleGoToQuestionAndAnswer = () => {
    router.push(`/exam-review/${subject}/${topic}`)
  }

  const handleRetakeExam = () => {
    router.push(`/exam/${subject}/${topic}`)
  }

  const handleBackToDashboard = () => {
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Exam Results
          </h1>
          <p className="text-muted-foreground">
            {subject} - {topic}
          </p>
          <p className="text-sm text-muted-foreground">
            Completed on {mockExamResult.completedAt.toLocaleDateString()} at{" "}
            {mockExamResult.completedAt.toLocaleTimeString()}
          </p>
        </div>

        {/* Overall Score Card */}
        <Card className="mb-8">
          <CardHeader className="text-center">
            <CardTitle>Overall Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center space-y-6">
              <CircularProgress
                percentage={mockExamResult.totalPercentage}
                size={150}
                title="Overall Score"
              />
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">
                    {mockExamResult.totalScore}/{mockExamResult.totalQuestions}
                  </div>
                  <div className="text-sm text-muted-foreground">Questions Correct</div>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">
                    {mockExamResult.totalPercentage}%
                  </div>
                  <div className="text-sm text-muted-foreground">Final Score</div>
                </div>
                
                <div className="text-center flex items-center justify-center space-x-2">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="text-2xl font-bold text-foreground">
                      {formatTime(mockExamResult.timeElapsed)}
                    </div>
                    <div className="text-sm text-muted-foreground">Time Elapsed</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subject Breakdown */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Subject Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mockExamResult.subjects.map((subjectResult) => (
                <div
                  key={subjectResult.subject}
                  className="flex items-center justify-between p-4 border border-border rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(subjectResult.status)}
                    <div>
                      <h3 className="font-medium text-foreground">
                        {subjectResult.subject}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {subjectResult.score}/{subjectResult.totalQuestions} questions
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-bold ${getScoreColor(subjectResult.score, subjectResult.totalQuestions)}`}>
                      {subjectResult.percentage}%
                    </div>
                    {getStatusBadge(subjectResult.status)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Insights */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Performance Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                <div>
                  <h4 className="font-medium text-foreground">Strengths</h4>
                  <p className="text-sm text-muted-foreground">
                    You performed excellently in Calculus and well in Geometry and Statistics.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
                <div>
                  <h4 className="font-medium text-foreground">Areas for Improvement</h4>
                  <p className="text-sm text-muted-foreground">
                    Focus more on Algebra concepts. Consider reviewing basic algebraic operations and equations.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-blue-500 mt-0.5" />
                <div>
                  <h4 className="font-medium text-foreground">Time Management</h4>
                  <p className="text-sm text-muted-foreground">
                    You completed the exam in {formatTime(mockExamResult.timeElapsed)}. Good time management!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Button
            onClick={handleGoToQuestionAndAnswer}
            size="lg"
            className="w-full sm:w-auto"
          >
            Go to Question And Answer
          </Button>
          
          <Button
            variant="outline"
            onClick={handleRetakeExam}
            size="lg"
            className="w-full sm:w-auto"
          >
            Retake Exam
          </Button>
          
          <Button
            variant="ghost"
            onClick={handleBackToDashboard}
            size="lg"
            className="w-full sm:w-auto"
          >
            Back to Dashboard
          </Button>
        </div>

        {/* Next Steps */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Recommended Next Steps</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border border-border rounded-lg">
                <h4 className="font-medium text-foreground mb-2">Practice More Algebra</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Take additional algebra practice tests to improve your score.
                </p>
                <Button variant="outline" size="sm">
                  Start Practice
                </Button>
              </div>
              
              <div className="p-4 border border-border rounded-lg">
                <h4 className="font-medium text-foreground mb-2">Review Mistakes</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Go through your incorrect answers to understand the concepts better.
                </p>
                <Button variant="outline" size="sm" onClick={handleGoToQuestionAndAnswer}>
                  Review Now
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}



