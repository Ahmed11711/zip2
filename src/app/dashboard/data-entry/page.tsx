'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DataEntryDashboard() {
  const router = useRouter();
  const [examType, setExamType] = useState<string>('');

  const handleCreateExam = () => {
    if (examType) {
      router.push(`/dashboard/data-entry/create-exam?type=${examType}`);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Data Entry Dashboard</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Create New Exam</h2>
        
        <div className="mb-4">
          <label htmlFor="examType" className="block text-sm font-medium text-gray-700 mb-1">
            Select Question Type
          </label>
          <select
            id="examType"
            value={examType}
            onChange={(e) => setExamType(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select a question type</option>
            <option value="written">Written</option>
            <option value="mcq">Multiple Choice</option>
            <option value="graph">Graph-based</option>
            <option value="recording">Recording</option>
          </select>
        </div>
        
        <button
          onClick={handleCreateExam}
          disabled={!examType}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Create Exam
        </button>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Exams</h2>
        <p className="text-gray-500 italic">No exams created yet.</p>
        {/* This will be replaced with a list of exams once we have data */}
      </div>
    </div>
  );
}