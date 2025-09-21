'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Define the exam type for TypeScript
type Exam = {
  subject: string;
  paper: string;
  grade: number;
  month: string;
  questionNumbers: number;
};

// Sample data for past exams
const initialExams: Exam[] = [
  { subject: 'Math', paper: 'Paper 1', grade: 8, month: 'Sep', questionNumbers: 20 },
  { subject: 'History', paper: 'Paper 1', grade: 7, month: 'Sep', questionNumbers: 15 },
  { subject: 'Science', paper: 'Paper 3', grade: 6, month: 'Sep', questionNumbers: 14 },
  { subject: 'English', paper: 'Paper 4', grade: 5, month: 'Sep', questionNumbers: 25 },
  { subject: 'Math', paper: 'Paper 5', grade: 4, month: 'Sep', questionNumbers: 30 },
  { subject: 'Math', paper: 'Paper 6', grade: 5, month: 'Sep', questionNumbers: 18 },
  { subject: 'Art', paper: 'Paper 7', grade: 5, month: 'Sep', questionNumbers: 5 },
  { subject: 'Art', paper: 'Paper 8', grade: 5, month: 'Sep', questionNumbers: 10 },
  { subject: 'English', paper: 'Paper 9', grade: 7, month: 'Sep', questionNumbers: 25 },
  { subject: 'Art', paper: 'Paper 10', grade: 2, month: 'Sep', questionNumbers: 20 },
  { subject: 'Science', paper: 'Paper 11', grade: 9, month: 'Sep', questionNumbers: 8 },
];

export default function PastExams() {
  const [exams, setExams] = useState<Exam[]>(initialExams);
  const [filters, setFilters] = useState({
    month: '',
    grade: '',
    subject: ''
  });

  // Filter exams based on selected filters
  const filteredExams = exams.filter(exam => {
    return (
      (filters.month === '' || exam.month === filters.month) &&
      (filters.grade === '' || exam.grade.toString() === filters.grade) &&
      (filters.subject === '' || exam.subject === filters.subject)
    );
  });

  // Handle filter changes
  const handleFilterChange = (filterType: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  // Handle exam deletion
  const handleDeleteExam = (index: number) => {
    const updatedExams = [...exams];
    updatedExams.splice(index, 1);
    setExams(updatedExams);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Past Exams</h1>
        <div className="flex space-x-2">
          {/* Filter dropdowns */}
          <div className="relative">
            <select
              className="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={filters.month}
              onChange={(e) => handleFilterChange('month', e.target.value)}
            >
              <option value="">Month</option>
              <option value="Sep">September</option>
              <option value="Oct">October</option>
              <option value="Nov">November</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
          
          <div className="relative">
            <select
              className="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={filters.grade}
              onChange={(e) => handleFilterChange('grade', e.target.value)}
            >
              <option value="">Grade</option>
              {[...Array(10)].map((_, i) => (
                <option key={i} value={i}>{i}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
          
          <div className="relative">
            <select
              className="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={filters.subject}
              onChange={(e) => handleFilterChange('subject', e.target.value)}
            >
              <option value="">Subjects</option>
              <option value="Math">Math</option>
              <option value="Science">Science</option>
              <option value="English">English</option>
              <option value="History">History</option>
              <option value="Art">Art</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Exams table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Paper</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Month</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Question Numbers</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredExams.map((exam, index) => (
              <tr key={index}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{exam.subject}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{exam.paper}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{exam.grade}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{exam.month}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{exam.questionNumbers}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button 
                    className="text-purple-600 hover:text-purple-900 mr-3"
                    aria-label="Edit exam"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button 
                    className="text-red-600 hover:text-red-900"
                    onClick={() => handleDeleteExam(index)}
                    aria-label="Delete exam"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}