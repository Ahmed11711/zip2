"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button/index"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const subjects = [
  { value: "math", label: "Mathematics" },
  { value: "english", label: "English" },
  { value: "science", label: "Science" },
  { value: "history", label: "History" },
]

const topics = {
  math: [
    { value: "algebra", label: "Algebra" },
    { value: "geometry", label: "Geometry" },
    { value: "calculus", label: "Calculus" },
    { value: "statistics", label: "Statistics" },
  ],
  english: [
    { value: "grammar", label: "Grammar" },
    { value: "literature", label: "Literature" },
    { value: "writing", label: "Writing" },
    { value: "reading", label: "Reading Comprehension" },
  ],
  science: [
    { value: "physics", label: "Physics" },
    { value: "chemistry", label: "Chemistry" },
    { value: "biology", label: "Biology" },
  ],
  history: [
    { value: "ancient", label: "Ancient History" },
    { value: "modern", label: "Modern History" },
    { value: "world", label: "World History" },
  ],
}

const paperTypes = [
  { value: "mcq", label: "Multiple Choice" },
  { value: "essay", label: "Essay" },
  { value: "mixed", label: "Mixed" },
]

export default function TopicQuestionsPage() {
  const [selectedSubject, setSelectedSubject] = useState<string>("")
  const [selectedTopic, setSelectedTopic] = useState<string>("")
  const [selectedPaperType, setSelectedPaperType] = useState<string>("")
  const [questionCount, setQuestionCount] = useState<string>("10")
  const [timerOption, setTimerOption] = useState<string>("with-timer")

  const handleStartExam = () => {
    if (!selectedSubject || !selectedTopic || !selectedPaperType) {
      alert("Please fill in all required fields")
      return
    }

    console.log({
      subject: selectedSubject,
      topic: selectedTopic,
      paperType: selectedPaperType,
      questionCount: parseInt(questionCount),
      withTimer: timerOption === "with-timer",
    })

    // Navigate to exam interface
    // router.push(`/exam/${selectedSubject}/${selectedTopic}`)
  }

  const availableTopics = selectedSubject ? topics[selectedSubject as keyof typeof topics] || [] : []

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-[#2D2D2D] tracking-tight">Topic-wise Questions</h1>
        <p className="text-lg text-[#6B6B6B]">
          Configure your exam settings and start practicing
        </p>
      </div>

      {/* Configuration Form */}
      <Card>
        <CardHeader>
          <CardTitle>Exam Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Subject Selection */}
          <div className="space-y-2">
            <Label htmlFor="subject">Subject *</Label>
            <Select value={selectedSubject} onValueChange={setSelectedSubject}>
              <SelectTrigger>
                <SelectValue placeholder="Select a subject" />
              </SelectTrigger>
              <SelectContent>
                {subjects.map((subject) => (
                  <SelectItem key={subject.value} value={subject.value}>
                    {subject.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Topic Selection */}
          <div className="space-y-2">
            <Label htmlFor="topic">Topic *</Label>
            <Select 
              value={selectedTopic} 
              onValueChange={setSelectedTopic}
              disabled={!selectedSubject}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a topic" />
              </SelectTrigger>
              <SelectContent>
                {availableTopics.map((topic) => (
                  <SelectItem key={topic.value} value={topic.value}>
                    {topic.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Paper Type Selection */}
          <div className="space-y-2">
            <Label htmlFor="paper-type">Paper Type *</Label>
            <Select value={selectedPaperType} onValueChange={setSelectedPaperType}>
              <SelectTrigger>
                <SelectValue placeholder="Select paper type" />
              </SelectTrigger>
              <SelectContent>
                {paperTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Question Count */}
          <div className="space-y-2">
            <Label htmlFor="question-count">Number of Questions</Label>
            <Input
              id="question-count"
              type="number"
              min="1"
              max="50"
              value={questionCount}
              onChange={(e) => setQuestionCount(e.target.value)}
              placeholder="Enter number of questions"
            />
          </div>

          {/* Timer Options */}
          <div className="space-y-3">
            <Label>Timer Settings</Label>
            <RadioGroup value={timerOption} onValueChange={setTimerOption}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="with-timer" id="with-timer" />
                <Label htmlFor="with-timer">With Timer</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="stop-timer" id="stop-timer" />
                <Label htmlFor="stop-timer">Stop Timer</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Start Exam Button */}
          <Button 
            onClick={handleStartExam}
            className="w-full font-semibold text-base"
            size="lg"
          >
            🚀 Start Exam
          </Button>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">1,247</div>
              <div className="text-sm text-muted-foreground">Total Questions</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">89%</div>
              <div className="text-sm text-muted-foreground">Average Score</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">24</div>
              <div className="text-sm text-muted-foreground">Completed Exams</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
