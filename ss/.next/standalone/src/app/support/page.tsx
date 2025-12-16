"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button/index"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { HelpCircle, MessageSquare, Mail, Phone, Clock, CheckCircle } from "lucide-react"

interface SupportTicket {
  id: string
  title: string
  status: "open" | "in-progress" | "resolved"
  priority: "low" | "medium" | "high"
  createdAt: Date
  lastUpdate: Date
}

const mockTickets: SupportTicket[] = [
  {
    id: "1",
    title: "Unable to submit exam answers",
    status: "in-progress",
    priority: "high",
    createdAt: new Date("2024-01-10"),
    lastUpdate: new Date("2024-01-12"),
  },
  {
    id: "2",
    title: "Question about pricing plans",
    status: "resolved",
    priority: "medium",
    createdAt: new Date("2024-01-08"),
    lastUpdate: new Date("2024-01-09"),
  },
  {
    id: "3",
    title: "Feature request: Dark mode",
    status: "open",
    priority: "low",
    createdAt: new Date("2024-01-05"),
    lastUpdate: new Date("2024-01-05"),
  },
]

const faqItems = [
  {
    question: "How do I reset my password?",
    answer: "You can reset your password by clicking the 'Forgot Password' link on the login page and following the instructions sent to your email.",
  },
  {
    question: "Can I retake an exam?",
    answer: "Yes, you can retake most exams. The number of attempts allowed depends on your subscription plan and the exam settings.",
  },
  {
    question: "How do I upgrade my subscription?",
    answer: "Go to the Packages page and select your desired plan. You can upgrade at any time and the changes will take effect immediately.",
  },
  {
    question: "What types of questions are supported?",
    answer: "We support multiple choice questions, written answers, graph plotting, and audio recordings.",
  },
  {
    question: "Is my data secure?",
    answer: "Yes, we use industry-standard encryption and security measures to protect your data. All exam data is stored securely and backed up regularly.",
  },
]

export default function SupportPage() {
  const [title, setTitle] = useState("")
  const [message, setMessage] = useState("")
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    console.log("Support ticket submitted:", { title, message, priority })
    
    // Reset form
    setTitle("")
    setMessage("")
    setPriority("medium")
    setIsSubmitting(false)
    
    alert("Your support ticket has been submitted successfully!")
  }

  const getStatusBadge = (status: SupportTicket["status"]) => {
    switch (status) {
      case "open":
        return <Badge variant="secondary">Open</Badge>
      case "in-progress":
        return <Badge variant="warning">In Progress</Badge>
      case "resolved":
        return <Badge variant="success">Resolved</Badge>
    }
  }

  const getPriorityBadge = (priority: SupportTicket["priority"]) => {
    switch (priority) {
      case "low":
        return <Badge variant="outline">Low</Badge>
      case "medium":
        return <Badge className="bg-blue-500 hover:bg-blue-600">Medium</Badge>
      case "high":
        return <Badge variant="destructive">High</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shadow-medium">
              <HelpCircle className="h-10 w-10 text-primary" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-[#2D2D2D] mb-6 tracking-tight">
            We're Here to Help!
          </h1>
          <p className="text-xl text-[#6B6B6B] max-w-2xl mx-auto">
            Get the support you need to make the most of your learning experience
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5" />
                  <span>Submit a Support Request</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title *</Label>
                    <Input
                      id="title"
                      type="text"
                      placeholder="Brief description of your issue"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority</Label>
                    <select
                      id="priority"
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as "low" | "medium" | "high")}
                      className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Problem/Recommendation *</Label>
                    <textarea
                      id="message"
                      className="w-full h-32 p-3 border border-input bg-background rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                      placeholder="Please describe your issue or recommendation in detail..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full font-semibold text-base"
                    size="lg"
                  >
                    {isSubmitting ? "📤 Sending..." : "📤 Send"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* FAQ Section */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {faqItems.map((item, index) => (
                    <div key={index} className="border border-border rounded-lg">
                      <button
                        className="w-full p-4 text-left hover:bg-muted/50 transition-colors"
                        onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium text-foreground">{item.question}</h3>
                          <div className={`transform transition-transform ${expandedFaq === index ? 'rotate-180' : ''}`}>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>
                      </button>
                      {expandedFaq === index && (
                        <div className="px-4 pb-4">
                          <p className="text-muted-foreground">{item.answer}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-sm text-muted-foreground">support@astar.com</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Support Hours</p>
                    <p className="text-sm text-muted-foreground">Mon-Fri: 9AM-6PM EST</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Response Time */}
            <Card>
              <CardHeader>
                <CardTitle>Response Times</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">High Priority</span>
                  <Badge variant="destructive">2-4 hours</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Medium Priority</span>
                  <Badge className="bg-blue-500 hover:bg-blue-600">1-2 days</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Low Priority</span>
                  <Badge variant="outline">3-5 days</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Recent Tickets */}
            <Card>
              <CardHeader>
                <CardTitle>Your Recent Tickets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockTickets.map((ticket) => (
                    <div key={ticket.id} className="p-3 border border-border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium truncate">{ticket.title}</span>
                        {getStatusBadge(ticket.status)}
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>#{ticket.id}</span>
                        {getPriorityBadge(ticket.priority)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
