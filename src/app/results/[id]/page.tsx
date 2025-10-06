"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button/index"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CircularProgress } from "@/components/dashboard/CircularProgress"
import { Check, X, Star, Send } from "lucide-react"
import { cn } from "@/lib/utils"

interface QuestionResult {
  id: number
  type: "mcq" | "written" | "graph" | "audio"
  question: string
  userAnswer: string
  correctAnswer?: string
  score: number
  maxScore: number
  isCorrect: boolean
  aiRating: number
  feedback: string
}

const mockResults: QuestionResult[] = [
  {
    id: 1,
    type: "mcq",
    question: "What is the derivative of x²?",
    userAnswer: "2x",
    correctAnswer: "2x",
    score: 3,
    maxScore: 3,
    isCorrect: true,
    aiRating: 5,
    feedback: "Perfect! You correctly applied the power rule of differentiation."
  },
  {
    id: 2,
    type: "written",
    question: "Explain the concept of limits in calculus.",
    userAnswer: "A limit is the value that a function approaches as the input approaches some value.",
    correctAnswer: "A limit describes the behavior of a function as its input approaches a particular value, representing the value the function tends toward.",
    score: 2,
    maxScore: 4,
    isCorrect: false,
    aiRating: 3,
    feedback: "Good basic understanding, but could be more comprehensive. Consider explaining continuity and the formal definition."
  },
  {
    id: 3,
    type: "graph",
    question: "Plot the graph of y = x² - 4x + 3",
    userAnswer: "[Graph drawing]",
    correctAnswer: "[Correct parabola]",
    score: 4,
    maxScore: 5,
    isCorrect: true,
    aiRating: 4,
    feedback: "Excellent graph! The parabola shape and vertex are correct. Minor issue with axis labeling."
  },
  {
    id: 4,
    type: "audio",
    question: "Record your explanation of the quadratic formula.",
    userAnswer: "[Audio recording]",
    correctAnswer: "[Sample audio]",
    score: 3,
    maxScore: 4,
    isCorrect: true,
    aiRating: 4,
    feedback: "Clear explanation with good pronunciation. Could include more examples."
  }
]

export default function ResultsPage() {
  const params = useParams()
  const [selectedQuestion, setSelectedQuestion] = useState<number>(1)
  const [comment, setComment] = useState("")

  const examId = params.id as string
  const totalScore = mockResults.reduce((sum, q) => sum + q.score, 0)
  const maxTotalScore = mockResults.reduce((sum, q) => sum + q.maxScore, 0)
  const currentQuestion = mockResults.find(q => q.id === selectedQuestion)

  const handleSendComment = () => {
    console.log("Sending comment:", comment)
    setComment("")
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={cn(
          "h-4 w-4",
          i < rating 
            ? "text-[#6B2D5C] fill-current" 
            : "text-gray-300"
        )}
      />
    ))
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Mathematics Paper 1
          </h1>
          <p className="text-muted-foreground">Elapsed Time 04:02:00</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Score Overview */}
            <Card>
              <CardHeader className="text-center">
                <CardTitle>Overall Score</CardTitle>
              </CardHeader>
              <CardContent className="flex justify-center">
                <CircularProgress
                  percentage={Math.round((totalScore / maxTotalScore) * 100)}
                  size={150}
                  title={`${totalScore}/${maxTotalScore}`}
                />
              </CardContent>
            </Card>

            {/* Current Question Result */}
            {currentQuestion && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-[#FF6B7A]">
                      Question: {currentQuestion.id:02d} ({currentQuestion.type.toUpperCase()})
                    </CardTitle>
                    <div className="text-[#FF6B7A] font-semibold">
                      Score: {currentQuestion.score}/{currentQuestion.maxScore}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Question */}
                  <div>
                    <h3 className="font-semibold mb-2">Question:</h3>
                    <p className="text-foreground">{currentQuestion.question}</p>
                  </div>

                  {/* User Answer */}
                  <div>
                    <h3 className="font-semibold mb-2">Your Answer:</h3>
                    <div className={cn(
                      "p-3 rounded-lg border",
                      currentQuestion.isCorrect 
                        ? "bg-green-50 border-green-200" 
                        : "bg-red-50 border-red-200"
                    )}>
                      {currentQuestion.type === "audio" ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-full h-8 bg-gray-200 rounded flex items-center px-3">
                            <div className="text-sm text-gray-600">🎵 Audio Recording</div>
                          </div>
                        </div>
                      ) : currentQuestion.type === "graph" ? (
                        <div className="w-full h-32 bg-gray-100 rounded flex items-center justify-center">
                          <span className="text-gray-500">📊 Graph Drawing</span>
                        </div>
                      ) : (
                        <p>{currentQuestion.userAnswer}</p>
                      )}
                    </div>
                  </div>

                  {/* Correct Answer */}
                  {currentQuestion.correctAnswer && !currentQuestion.isCorrect && (
                    <div>
                      <h3 className="font-semibold mb-2">Correct Answer:</h3>
                      <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                        <p>{currentQuestion.correctAnswer}</p>
                      </div>
                    </div>
                  )}

                  {/* AI Feedback */}
                  <div className="border-t pt-6">
                    <h3 className="font-semibold mb-3">AI Feedback:</h3>
                    <p className="text-muted-foreground mb-4">{currentQuestion.feedback}</p>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-sm font-medium">AI Correction Rating:</span>
                      <div className="flex items-center gap-1">
                        {renderStars(currentQuestion.aiRating)}
                      </div>
                    </div>

                    {/* Comment Section */}
                    <div className="space-y-3">
                      <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Add your comment..."
                        className="w-full h-20 p-3 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <Button 
                        onClick={handleSendComment}
                        disabled={!comment.trim()}
                        className="bg-[#6B2D5C] hover:bg-[#8B3D7C]"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Send
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Sidebar - Question Navigation */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {mockResults.map((question) => (
                    <Button
                      key={question.id}
                      variant={selectedQuestion === question.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedQuestion(question.id)}
                      className={cn(
                        "relative",
                        question.isCorrect
                          ? "bg-[#4CAF50] text-white hover:bg-[#4CAF50]/90"
                          : "bg-[#EF4444] text-white hover:bg-[#EF4444]/90"
                      )}
                    >
                      <span className="mr-2">{question.id}</span>
                      {question.isCorrect ? (
                        <Check className="h-3 w-3" />
                      ) : (
                        <X className="h-3 w-3" />
                      )}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Topic Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Topic Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Algebra</span>
                    <span className="text-[#6B2D5C] font-semibold">3/5</span>
                  </div>
                  <Progress value={60} className="h-2" />
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Geometry</span>
                    <span className="text-[#6B2D5C] font-semibold">4/5</span>
                  </div>
                  <Progress value={80} className="h-2" />
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Trigonometry</span>
                    <span className="text-[#6B2D5C] font-semibold">5/5</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Calculus</span>
                    <span className="text-[#6B2D5C] font-semibold">4/5</span>
                  </div>
                  <Progress value={80} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}



