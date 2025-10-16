'use client';

import { useState } from "react";
import { StudentsTable } from "@/components/dashboard/StudentsTable";
import { Search, Loader2 } from "lucide-react";
import { useStudents } from "@/hooks/useTeacherDashboard";

// Mock data - would be replaced with API calls in production
const allStudentsData = [
  {
    id: "1",
    name: "Ahmed Ali",
    subject: "Math",
    time: "03:25",
    trialNumber: 200,
    finalDuration: "44 Min",
    finalResult: "17/20",
  },
  {
    id: "2",
    name: "Omar Salem",
    subject: "History",
    time: "08:05",
    trialNumber: 18,
    finalDuration: "15 Min",
    finalResult: "18/20",
  },
  {
    id: "3",
    name: "Abdulla Ali",
    subject: "Science",
    time: "11:20",
    trialNumber: 20,
    finalDuration: "20 Min",
    finalResult: "8/20",
  },
  {
    id: "4",
    name: "Mohammed Qadr",
    subject: "English",
    time: "12:08",
    trialNumber: 15,
    finalDuration: "22 Min",
    finalResult: "11/20",
  },
  {
    id: "5",
    name: "Asmaa Khaled",
    subject: "Math",
    time: "05:40",
    trialNumber: 22,
    finalDuration: "40 Min",
    finalResult: "20/20",
  },
  {
    id: "6",
    name: "Salma Ali",
    subject: "Math",
    time: "03:25",
    trialNumber: 44,
    finalDuration: "5 Min",
    finalResult: "2/20",
  },
  {
    id: "7",
    name: "Osama Ahmed",
    subject: "Art",
    time: "10:18",
    trialNumber: 17,
    finalDuration: "40 Min",
    finalResult: "20/20",
  },
  {
    id: "8",
    name: "Fatima Mahmoud",
    subject: "Physics",
    time: "09:30",
    trialNumber: 25,
    finalDuration: "35 Min",
    finalResult: "16/20",
  },
  {
    id: "9",
    name: "Youssef Adel",
    subject: "Chemistry",
    time: "14:15",
    trialNumber: 30,
    finalDuration: "50 Min",
    finalResult: "19/20",
  },
  {
    id: "10",
    name: "Nour Hassan",
    subject: "Biology",
    time: "11:45",
    trialNumber: 15,
    finalDuration: "30 Min",
    finalResult: "14/20",
  },
  {
    id: "11",
    name: "Kareem Samy",
    subject: "Geography",
    time: "13:20",
    trialNumber: 22,
    finalDuration: "25 Min",
    finalResult: "12/20",
  },
  {
    id: "12",
    name: "Layla Ibrahim",
    subject: "Math",
    time: "10:05",
    trialNumber: 18,
    finalDuration: "45 Min",
    finalResult: "15/20",
  }
];

const subjects = ["All Subjects", "Math", "Physics", "Chemistry", "Biology", "History", "Geography", "English", "Art", "Science"];

// This would be used in production
// export const metadata = {
//   title: 'Students List | Teacher Dashboard',
//   description: 'View and manage all students, their exam results, and performance metrics.',
// };

export default function StudentsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All Subjects");
  const [currentPage, setCurrentPage] = useState(1);
  
  // In a real implementation, we would use the API hook
  // const { students, loading, error } = useStudents({ 
  //   search: searchTerm, 
  //   subject: selectedSubject !== "All Subjects" ? selectedSubject : undefined
  // });
  
  // For now, using mock data
  const loading = false;
  const error = null;
  
  // Filter students based on search term and selected subject
  const filteredStudents = allStudentsData.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === "All Subjects" || student.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });
  
  // Pagination logic
  const studentsPerPage = 8;
  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);
  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * studentsPerPage,
    currentPage * studentsPerPage
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-[#6B2D5C]" />
        <span className="ml-2">Loading students data...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="sr-only">Students List</h1>
      
      {/* Filters */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B2D5C] w-full md:w-64"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1); // Reset to first page on new search
            }}
            aria-label="Search students"
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {subjects.map((subject) => (
            <button
              key={subject}
              className={`px-4 py-2 text-sm rounded-full transition-colors ${
                selectedSubject === subject
                  ? "bg-[#6B2D5C] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              onClick={() => {
                setSelectedSubject(subject);
                setCurrentPage(1); // Reset to first page on new filter
              }}
              aria-label={`Filter by ${subject}`}
            >
              {subject}
            </button>
          ))}
        </div>
      </div>
      
      {/* Students Table */}
      <div className="bg-white rounded-xl shadow-sm">
        <StudentsTable students={paginatedStudents} showViewAll={false} />
      </div>
      
      {/* Pagination */}
      <div className="flex justify-center mt-6">
        <nav className="flex items-center space-x-2" aria-label="Pagination">
          <button 
            className={`px-3 py-1 rounded border border-gray-300 ${currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'text-gray-500 hover:bg-gray-50'}`}
            onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            Previous
          </button>
          
          {[...Array(Math.min(5, totalPages))].map((_, i) => {
            // Show first 3 pages, current page, and last page
            let pageNum;
            if (totalPages <= 5) {
              pageNum = i + 1;
            } else if (currentPage <= 3) {
              pageNum = i + 1;
              if (i === 4) pageNum = totalPages;
            } else if (currentPage >= totalPages - 2) {
              pageNum = totalPages - 4 + i;
            } else {
              pageNum = currentPage - 2 + i;
              if (i === 4) pageNum = totalPages;
            }
            
            return (
              <button 
                key={i}
                className={`px-3 py-1 rounded ${pageNum === currentPage ? 'bg-[#6B2D5C] text-white' : 'border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                onClick={() => setCurrentPage(pageNum)}
                aria-label={`Page ${pageNum}`}
                aria-current={pageNum === currentPage ? 'page' : undefined}
              >
                {pageNum}
              </button>
            );
          })}
          
          {totalPages > 5 && currentPage < totalPages - 2 && (
            <span className="px-2 text-gray-500">...</span>
          )}
          
          <button 
            className={`px-3 py-1 rounded border border-gray-300 ${currentPage === totalPages ? 'text-gray-400 cursor-not-allowed' : 'text-gray-500 hover:bg-gray-50'}`}
            onClick={() => currentPage < totalPages && setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next page"
          >
            Next
          </button>
        </nav>
      </div>
      
      <p className="text-sm text-gray-500 text-center">
        Showing {Math.min((currentPage - 1) * studentsPerPage + 1, filteredStudents.length)}-
        {Math.min(currentPage * studentsPerPage, filteredStudents.length)} of {filteredStudents.length} students
      </p>
    </div>
  );
}