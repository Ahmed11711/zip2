'use client';

import { useState } from "react";
import { Loader2, MessageCircle, Search, Send } from "lucide-react";
import { useInquiries, useInquiryDetails } from "@/hooks/useTeacherDashboard";

// Fallback data for inquiries
const inquiriesData = [
  {
    id: "1",
    student: "Ahmed Ali",
    subject: "Math",
    question: "How do I solve quadratic equations?",
    date: "May 15, 2023",
    status: "pending"
  },
  {
    id: "2",
    student: "Omar Salem",
    subject: "Physics",
    question: "Can you explain Newton's third law?",
    date: "May 14, 2023",
    status: "answered"
  },
  {
    id: "3",
    student: "Fatima Mahmoud",
    subject: "Chemistry",
    question: "What's the difference between covalent and ionic bonds?",
    date: "May 12, 2023",
    status: "pending"
  },
  {
    id: "4",
    student: "Layla Ibrahim",
    subject: "Biology",
    question: "How does photosynthesis work?",
    date: "May 10, 2023",
    status: "answered"
  },
  {
    id: "5",
    student: "Mohammed Qadr",
    subject: "History",
    question: "What were the main causes of World War II?",
    date: "May 8, 2023",
    status: "pending"
  }
];

export default function InquiriesPage() {
  const [selectedInquiry, setSelectedInquiry] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all"); // all, pending, answered
  
  // Using our API hooks
  const { inquiries, isLoading, error, replyToInquiry } = useInquiries();
  const { inquiry: selectedInquiryDetails, isLoading: isLoadingDetails } = 
    useInquiryDetails(selectedInquiry || "");
  
  // Filter inquiries based on search term and filter
  const filteredInquiries = (inquiries || inquiriesData).filter(inquiry => {
    const matchesSearch = 
      inquiry.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inquiry.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inquiry.subject.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = 
      filter === "all" || 
      (filter === "pending" && inquiry.status === "pending") ||
      (filter === "answered" && inquiry.status === "answered");
    
    return matchesSearch && matchesFilter;
  });
  
  const selectedInquiryData = inquiriesData.find(inquiry => inquiry.id === selectedInquiry);
  
  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInquiry) return;
    
    // Using our API hook to send reply
    replyToInquiry({
      inquiryId: selectedInquiry,
      reply: replyText
    });
    
    setReplyText("");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-[#2D2D2D]">Student Inquiries</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inquiries List */}
        <div className="lg:col-span-1 bg-white rounded-xl shadow-sm p-4">
          <div className="mb-4">
            <div className="relative mb-4">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B2D5C] w-full"
                placeholder="Search inquiries..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex space-x-2 mb-4">
              <button
                className={`px-3 py-1 text-sm rounded-full transition-colors ${
                  filter === "all"
                    ? "bg-[#6B2D5C] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                onClick={() => setFilter("all")}
              >
                All
              </button>
              <button
                className={`px-3 py-1 text-sm rounded-full transition-colors ${
                  filter === "pending"
                    ? "bg-[#6B2D5C] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                onClick={() => setFilter("pending")}
              >
                Pending
              </button>
              <button
                className={`px-3 py-1 text-sm rounded-full transition-colors ${
                  filter === "answered"
                    ? "bg-[#6B2D5C] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                onClick={() => setFilter("answered")}
              >
                Answered
              </button>
            </div>
          </div>
          
          {isLoading ? (
            <div className="flex items-center justify-center py-10">
              <Loader2 className="h-8 w-8 text-[#6B2D5C] animate-spin" />
            </div>
          ) : error ? (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg">
              Failed to load inquiries. Please try again.
            </div>
          ) : filteredInquiries.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              No inquiries found
            </div>
          ) : (
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {filteredInquiries.map((inquiry) => (
                <div
                  key={inquiry.id}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedInquiry === inquiry.id
                      ? "bg-[#F8F0F5] border-l-4 border-[#6B2D5C]"
                      : "hover:bg-gray-50 border-l-4 border-transparent"
                  }`}
                  onClick={() => setSelectedInquiry(inquiry.id)}
                >
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-medium text-[#2D2D2D]">{inquiry.student}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      inquiry.status === "pending" 
                        ? "bg-amber-100 text-amber-800" 
                        : "bg-green-100 text-green-800"
                    }`}>
                      {inquiry.status === "pending" ? "Pending" : "Answered"}
                    </span>
                  </div>
                  <p className="text-sm text-[#6B6B6B] mb-1">{inquiry.subject}</p>
                  <p className="text-sm text-[#2D2D2D] line-clamp-2">{inquiry.question}</p>
                  <p className="text-xs text-[#6B6B6B] mt-2">{inquiry.date}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Inquiry Details */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6 flex flex-col h-[700px]">
          {isLoadingDetails ? (
            <div className="flex items-center justify-center py-10">
              <Loader2 className="h-8 w-8 text-[#6B2D5C] animate-spin" />
            </div>
          ) : selectedInquiryData ? (
            <>
              <div className="mb-4 pb-4 border-b border-gray-200">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-xl font-semibold text-[#2D2D2D]">{selectedInquiryData.student}</h2>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    selectedInquiryData.status === "pending" 
                      ? "bg-amber-100 text-amber-800" 
                      : "bg-green-100 text-green-800"
                  }`}>
                    {selectedInquiryData.status === "pending" ? "Pending" : "Answered"}
                  </span>
                </div>
                <div className="flex items-center text-sm text-[#6B6B6B] mb-2">
                  <span className="mr-4">Subject: {selectedInquiryData.subject}</span>
                  <span>Date: {selectedInquiryData.date}</span>
                </div>
              </div>
              
              <div className="flex-grow overflow-y-auto mb-4">
                {/* Student Question */}
                <div className="mb-6">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#F8F0F5] flex items-center justify-center">
                      <span className="text-[#6B2D5C] text-sm font-semibold">
                        {selectedInquiryData.student.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#2D2D2D] mb-1">
                        {selectedInquiryData.student}
                      </p>
                      <div className="bg-gray-100 rounded-lg p-3">
                        <p className="text-[#2D2D2D]">{selectedInquiryData.question}</p>
                      </div>
                      <p className="text-xs text-[#6B6B6B] mt-1">{selectedInquiryData.date}</p>
                    </div>
                  </div>
                </div>
                
                {/* Teacher Reply (if answered) */}
                {selectedInquiryData.status === "answered" && (
                  <div className="mb-6">
                    <div className="flex items-start gap-3 justify-end">
                      <div>
                        <p className="text-sm font-medium text-[#2D2D2D] mb-1 text-right">
                          You
                        </p>
                        <div className="bg-[#F8F0F5] rounded-lg p-3">
                          <p className="text-[#2D2D2D]">
                            {selectedInquiryData.id === "2" 
                              ? "Newton's third law states that for every action, there is an equal and opposite reaction. This means that when one object exerts a force on a second object, the second object exerts an equal force in the opposite direction on the first object."
                              : "Photosynthesis is the process by which green plants and some other organisms use sunlight to synthesize foods with the help of chlorophyll. It converts carbon dioxide and water into glucose and oxygen using the energy from sunlight."}
                          </p>
                        </div>
                        <p className="text-xs text-[#6B6B6B] mt-1 text-right">
                          {selectedInquiryData.id === "2" ? "May 14, 2023" : "May 10, 2023"}
                        </p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-[#6B2D5C] flex items-center justify-center">
                        <span className="text-white text-sm font-semibold">T</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Reply Form */}
              <div className="mt-auto">
                <form onSubmit={handleSendReply} className="flex items-end gap-2">
                  <div className="flex-grow">
                    <label htmlFor="reply" className="block text-sm font-medium text-[#2D2D2D] mb-1">
                      Your Reply
                    </label>
                    <textarea
                      id="reply"
                      rows={3}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#6B2D5C]"
                      placeholder="Type your reply here..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-3 bg-[#6B2D5C] text-white rounded-lg hover:bg-[#5a2650] transition-colors"
                    disabled={!replyText.trim()}
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <MessageCircle className="h-16 w-16 text-gray-300 mb-4" />
              <h3 className="text-xl font-medium text-[#2D2D2D] mb-2">No Inquiry Selected</h3>
              <p className="text-[#6B6B6B]">
                Select an inquiry from the list to view details and respond
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}