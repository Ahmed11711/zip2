"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button/index"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const subjects = [
  { value: "english", label: "English" },
  { value: "math", label: "Mathematics" },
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
  const [selectedSubject, setSelectedSubject] = useState<string>("english")
  const [selectedTopic, setSelectedTopic] = useState<string>("grammar")
  const [selectedPaperType, setSelectedPaperType] = useState<string>("mcq")
  const [questionCount, setQuestionCount] = useState<string>("800")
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
    <div className="max-w-10xl mx-auto p-8">
      {/* Main Card Container - Made bigger */}
      <Card className="border-0 shadow-lg rounded-[40px]  min-h-[800px] py-18">
        <CardContent className="p-0">
          {/* Header - Made bigger */}
          <div className="text-center mb-20 pt-12">
            <h1 className="text-4xl font-poppins font-medium text-[#1A1A1A] tracking-wide">
              English
            </h1>
          </div>

          {/* Configuration Form - Horizontal Layout with bigger spacing */}
          <div className="flex flex-col lg:flex-row gap-20 lg:gap-40 px-12 lg:px-24">
            {/* Left Column */}
            <div className="flex-1 space-y-16">
              {/* Topic Selection - Made bigger */}
              <div className="flex items-center gap-8">
                <Label className="text-2xl font-poppins font-medium text-[#1A1A1A] whitespace-nowrap min-w-[80px]">
                  Topic
                </Label>
                <Select value={selectedTopic} onValueChange={setSelectedTopic}>
                  <SelectTrigger className="w-90 h-18 border-2 border-[#D9D9D9] rounded-[25px] px-8 text-xl font-poppins font-normal text-[#555555]">
                    <SelectValue placeholder="Select a topic" />
                  </SelectTrigger>
                  <SelectContent className="text-xl rounded-[20px]">
                    {availableTopics.map((topic) => (
                      <SelectItem key={topic.value} value={topic.value} className="text-xl font-poppins py-4">
                        {topic.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Paper Type Selection - Made bigger */}
              <div className="flex items-center gap-8">
                <Label className="text-2xl font-poppins font-medium text-[#1A1A1A] whitespace-nowrap min-w-[80px]">
                  Paper
                </Label>
                <Select value={selectedPaperType} onValueChange={setSelectedPaperType}>
                  <SelectTrigger className="w-90 h-18 border-2 border-[#D9D9D9] rounded-[25px] px-8 text-xl font-poppins font-normal text-[#555555]">
                    <SelectValue placeholder="Select paper type" />
                  </SelectTrigger>
                  <SelectContent className="text-xl rounded-[20px]">
                    {paperTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value} className="text-xl font-poppins py-4">
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Right Column */}
            <div className="flex-1">
              <div className="space-y-16">
                {/* Question Count - Made bigger */}
                <div className="flex items-center gap-2">
                  <Label className="text-xl font-poppins font-medium text-[#1A1A1A] whitespace-nowrap min-w-[220px]">
                    Number of Questions
                  </Label>
                  <div className="relative">
                    <Input
                      type="number"
                      min="1"
                      max="900"
                      value={questionCount}
                      onChange={(e) => setQuestionCount(e.target.value)}
                      className="w-28 h-18 border-2 border-[#D9D9D9] rounded-[25px] px-6 text-xl font-poppins font-normal text-[#555555] text-center"
                    />
                  </div>
                </div>

                {/* Timer Options - Made bigger */}
                <div className="flex items-center gap-2">
                  <div className="min-w-[20px]"></div> {/* Spacer for alignment */}
                  <RadioGroup value={timerOption} onValueChange={setTimerOption} className="flex gap-3">
                    <div className="flex items-center gap-4">
                      <RadioGroupItem 
                        value="with-timer" 
                        id="with-timer" 
                        className="w-5 h-5 border-2 border-[#5D1555] text-[#5D1555]"
                      />
                      <Label 
                        htmlFor="with-timer" 
                        className="text-medium font-poppins font-semibold text-[#555555] cursor-pointer"
                      >
                        With Timer
                      </Label>
                    </div>
                    <div className="flex items-center gap-4">
                      <RadioGroupItem 
                        value="stop-timer" 
                        id="stop-timer" 
                        className="w-5 h-5 border-2 border-[#5D1555] text-[#5D1555]"
                      />
                      <Label 
                        htmlFor="stop-timer" 
                        className="text-medium font-poppins font-semibold text-[#555555] cursor-pointer"
                      >
                        Stop Timer
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
            </div>
          </div>

          {/* Start Exam Button - Made bigger */}
          <div className="flex justify-center mt-26 pb-14">
            <Button 
              onClick={handleStartExam}
              className="w-80 h-16 bg-[#5D1555] hover:bg-[#4A1144] rounded-[15px] font-poppins font-medium text-2xl text-white shadow-lg"
            >
              Start Exam
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}