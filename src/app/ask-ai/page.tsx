"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button/index"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { TopNavigation, SideNavigation } from "@/components/layout/StudentNavigation"
import { Footer } from "@/components/layout/Footer"
import { cn } from "@/lib/utils"
import { Send, Paperclip, ThumbsUp, ThumbsDown } from "lucide-react"

interface ChatMessage {
  id: string
  content: string
  isUser: boolean
  timestamp: Date
  reviewed?: boolean
}

interface ChatConversation {
  id: string
  title: string
  messages: ChatMessage[]
}

const mockConversations: ChatConversation[] = [
  {
    id: "1",
    title: "Math Question",
    messages: [
      { id: "1", content: "How do I solve quadratic equations?", isUser: true, timestamp: new Date() },
      { id: "2", content: "To solve quadratic equations, you can use the quadratic formula: x = (-b ± √(b²-4ac)) / 2a\n\nStep 1: Identify coefficients a, b, and c\nStep 2: Substitute into the formula\nStep 3: Simplify", isUser: false, timestamp: new Date(), reviewed: true }
    ]
  },
  {
    id: "2", 
    title: "English Task",
    messages: [
      { id: "3", content: "What is the difference between metaphor and simile?", isUser: true, timestamp: new Date() },
      { id: "4", content: "Great question! Here's the difference:\n\nMetaphor: Direct comparison without using 'like' or 'as'\nExample: 'Life is a journey'\n\nSimile: Comparison using 'like' or 'as'\nExample: 'Life is like a journey'", isUser: false, timestamp: new Date(), reviewed: false }
    ]
  },
  {
    id: "3",
    title: "This Exam is a diff",
    messages: []
  },
  {
    id: "4", 
    title: "A statement write",
    messages: []
  },
  {
    id: "5",
    title: "Math Method", 
    messages: []
  },
  {
    id: "6",
    title: "Difficult Question",
    messages: []
  }
]

export default function AskAIPage() {
  const [activeConversation, setActiveConversation] = useState<string>("1")
  const [message, setMessage] = useState("")
  const [conversations, setConversations] = useState(mockConversations)

  const currentConversation = conversations.find(c => c.id === activeConversation)

  const handleSendMessage = () => {
    if (!message.trim()) return

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      content: message,
      isUser: true,
      timestamp: new Date()
    }

    setConversations(prev => prev.map(conv => 
      conv.id === activeConversation 
        ? { ...conv, messages: [...conv.messages, newMessage] }
        : conv
    ))

    setMessage("")

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: "I understand your question. Let me help you with a detailed explanation...",
        isUser: false,
        timestamp: new Date(),
        reviewed: Math.random() > 0.5
      }

      setConversations(prev => prev.map(conv => 
        conv.id === activeConversation 
          ? { ...conv, messages: [...conv.messages, aiResponse] }
          : conv
      ))
    }, 1000)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F3F0]">
      <TopNavigation />

      <div className="flex flex-1">
        <SideNavigation />

        <div className="flex flex-1">
          {/* Left Sidebar - Conversations */}
          <div className="w-80 bg-white border-r border-[#E5E3E0] shadow-soft">
          <div className="p-6 border-b border-border">
            <h2 className="text-xl font-bold text-foreground">Chats</h2>
          </div>
          
          <div className="overflow-y-auto h-[calc(100vh-80px)]">
            {conversations.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => setActiveConversation(conversation.id)}
                className={cn(
                  "w-full p-4 text-left hover:bg-muted transition-colors border-b border-border",
                  activeConversation === conversation.id 
                    ? "bg-[#6B2D5C] text-white" 
                    : "text-foreground"
                )}
              >
                <div className="font-medium truncate">{conversation.title}</div>
                {conversation.messages.length > 0 && (
                  <div className={cn(
                    "text-sm mt-1 truncate",
                    activeConversation === conversation.id 
                      ? "text-white/80" 
                      : "text-muted-foreground"
                  )}>
                    {conversation.messages[conversation.messages.length - 1].content}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="p-6 border-b border-border bg-white">
            <h1 className="text-2xl font-bold text-foreground">
              {currentConversation?.title || "Select a conversation"}
            </h1>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {currentConversation?.messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex",
                  msg.isUser ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[70%] rounded-xl p-4",
                    msg.isUser
                      ? "bg-muted text-foreground"
                      : "bg-white border border-border text-foreground"
                  )}
                >
                  <div className="whitespace-pre-wrap">{msg.content}</div>
                  
                  {!msg.isUser && (
                    <div className="mt-4 space-y-3">
                      {/* Review Status */}
                      <div className="flex items-center gap-2">
                        {msg.reviewed ? (
                          <Badge 
                            className="bg-[#FF6B7A] text-white hover:bg-[#FF6B7A]/80"
                          >
                            Reviewed by Teacher
                          </Badge>
                        ) : (
                          <Badge variant="destructive">
                            Not Reviewed by Teacher yet
                          </Badge>
                        )}
                      </div>
                      
                      {/* Thumbs up/down */}
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <ThumbsUp className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <ThumbsDown className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-6 border-t border-border bg-white">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon">
                <Paperclip className="h-5 w-5" />
              </Button>
              
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="ASK Ai Here Anything"
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1"
              />
              
              <Button 
                onClick={handleSendMessage}
                disabled={!message.trim()}
                size="icon"
                className="bg-[#6B2D5C] hover:bg-[#8B3D7C] text-white rounded-full"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
