"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button/index"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { formatTime } from "@/lib/utils"
import { Clock, Mic, MicOff, Save, Send } from "lucide-react"

interface Question {
  id: string
  type: "mcq" | "written" | "graph" | "recording"
  question: string
  options?: string[]
  correctAnswer?: string
  userAnswer?: string
  points: number
}

const mockQuestions: Question[] = [
  {
    id: "1",
    type: "mcq",
    question: "What is the derivative of x²?",
    options: ["2x", "x", "2", "x²"],
    correctAnswer: "2x",
    points: 5,
  },
  {
    id: "2",
    type: "written",
    question: "Explain the concept of limits in calculus.",
    points: 10,
  },
  {
    id: "3",
    type: "graph",
    question: "Plot the graph of y = x² - 4x + 3",
    points: 15,
  },
  {
    id: "4",
    type: "recording",
    question: "Record your explanation of the quadratic formula.",
    points: 10,
  },
]

export default function ExamInterface() {
  const params = useParams()
  const router = useRouter()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [isRecording, setIsRecording] = useState(false)
  const [canvasRef, setCanvasRef] = useState<HTMLCanvasElement | null>(null)
  const [isDrawing, setIsDrawing] = useState(false)

  const subject = params.subject as string
  const topic = params.topic as string
  const currentQuestion = mockQuestions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / mockQuestions.length) * 100

  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Canvas drawing setup
  useEffect(() => {
    if (canvasRef && currentQuestion.type === "graph") {
      const ctx = canvasRef.getContext("2d")
      if (ctx) {
        ctx.strokeStyle = "#6B2D5C"
        ctx.lineWidth = 2
        ctx.lineCap = "round"
      }
    }
  }, [canvasRef, currentQuestion.type])

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }))
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < mockQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
    }
  }

  const handleSaveWithoutCorrection = () => {
    console.log("Saving answers without correction:", answers)
    // Save progress
  }

  const handleSendForCorrection = () => {
    console.log("Sending for correction:", answers)
    router.push(`/exam-results/${subject}/${topic}`)
  }

  // Canvas drawing handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef) return
    setIsDrawing(true)
    const rect = canvasRef.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const ctx = canvasRef.getContext("2d")
    if (ctx) {
      ctx.beginPath()
      ctx.moveTo(x, y)
    }
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef) return
    const rect = canvasRef.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const ctx = canvasRef.getContext("2d")
    if (ctx) {
      ctx.lineTo(x, y)
      ctx.stroke()
    }
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const clearCanvas = () => {
    if (!canvasRef) return
    const ctx = canvasRef.getContext("2d")
    if (ctx) {
      ctx.clearRect(0, 0, canvasRef.width, canvasRef.height)
    }
  }

  // Recording handlers
  const toggleRecording = () => {
    setIsRecording(!isRecording)
    // Implement actual recording logic here
  }

  const renderQuestionContent = () => {
    switch (currentQuestion.type) {
      case "mcq":
        return (
          <div className="space-y-4">
            <RadioGroup
              value={answers[currentQuestion.id] || ""}
              onValueChange={(value) => handleAnswerChange(currentQuestion.id, value)}
            >
              {currentQuestion.options?.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="cursor-pointer">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        )

      case "written":
        return (
          <div className="space-y-4">
            <textarea
              className="w-full h-32 p-3 border border-border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="Type your answer here..."
              value={answers[currentQuestion.id] || ""}
              onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
            />
          </div>
        )

      case "graph":
        return (
          <div className="space-y-4">
            <div className="border border-border rounded-md p-4">
              <canvas
                ref={setCanvasRef}
                width={600}
                height={400}
                className="border border-gray-300 cursor-crosshair w-full max-w-full"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={clearCanvas}>
                Clear Canvas
              </Button>
            </div>
          </div>
        )

      case "recording":
        return (
          <div className="space-y-4">
            <div className="flex flex-col items-center space-y-4 p-8 border border-border rounded-md">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                {isRecording ? (
                  <MicOff className="h-8 w-8 text-red-500" />
                ) : (
                  <Mic className="h-8 w-8 text-primary" />
                )}
              </div>
              <Button
                variant={isRecording ? "destructive" : "default"}
                onClick={toggleRecording}
                className="px-8"
              >
                {isRecording ? "Stop Recording" : "Start Recording"}
              </Button>
              {isRecording && (
                <div className="flex items-center space-x-2 text-red-500">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-sm">Recording...</span>
                </div>
              )}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {subject} - {topic}
            </h1>
            <p className="text-muted-foreground">
              Question {currentQuestionIndex + 1} of {mockQuestions.length}
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {formatTime(timeElapsed)}
              </span>
            </div>
            <Badge variant="outline">
              {currentQuestion.points} points
            </Badge>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <Progress value={progress} className="h-2" />
          <p className="text-sm text-muted-foreground mt-2">
            Progress: {Math.round(progress)}%
          </p>
        </div>

        {/* Question Card */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">
                Question {currentQuestionIndex + 1}
              </CardTitle>
              <Badge variant="secondary">
                {currentQuestion.type.toUpperCase()}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <p className="text-foreground text-lg">
                {currentQuestion.question}
              </p>
              {renderQuestionContent()}
            </div>
          </CardContent>
        </Card>

        {/* Navigation and Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handlePreviousQuestion}
              disabled={currentQuestionIndex === 0}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              onClick={handleNextQuestion}
              disabled={currentQuestionIndex === mockQuestions.length - 1}
            >
              Next
            </Button>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleSaveWithoutCorrection}
              className="flex items-center gap-2"
            >
              <Save className="h-4 w-4" />
              Save Without Correction
            </Button>
            <Button
              onClick={handleSendForCorrection}
              className="flex items-center gap-2"
            >
              <Send className="h-4 w-4" />
              Send For Correction
            </Button>
          </div>
        </div>

        {/* Question Navigation */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-sm">Question Navigation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {mockQuestions.map((_, index) => (
                <Button
                  key={index}
                  variant={index === currentQuestionIndex ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentQuestionIndex(index)}
                  className={`w-10 h-10 ${
                    answers[mockQuestions[index].id] ? "bg-green-100 border-green-300" : ""
                  }`}
                >
                  {index + 1}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}



