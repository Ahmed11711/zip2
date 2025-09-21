'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import WrittenQuestionForm from '@/components/forms/WrittenQuestionForm';
import MCQQuestionForm from '@/components/forms/MCQQuestionForm';
import GraphQuestionForm from '@/components/forms/GraphQuestionForm';
import RecordingQuestionForm from '@/components/forms/RecordingQuestionForm';

export default function CreateExam() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [examType, setExamType] = useState<string>('');
  const [examData, setExamData] = useState({
    title: '',
    description: '',
    subject: '',
    grade: '',
    timeLimit: 60, // in minutes
    questions: []
  });

  useEffect(() => {
    const type = searchParams.get('type');
    if (type) {
      setExamType(type);
    } else {
      // Redirect back if no type is specified
      router.push('/dashboard/data-entry');
    }
  }, [searchParams, router]);

  const handleExamDataChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setExamData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Here we would typically send the data to an API
    console.log('Exam data to submit:', examData);
    
    // For now, just redirect back to the dashboard
    alert('Exam created successfully!');
    router.push('/dashboard/data-entry');
  };

  const renderQuestionForm = () => {
    switch (examType) {
      case 'written':
        return <WrittenQuestionForm />;
      case 'mcq':
        return <MCQQuestionForm />;
      case 'graph':
        return <GraphQuestionForm />;
      case 'recording':
        return <RecordingQuestionForm />;
      default:
        return <div>Please select a valid question type</div>;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">
        Create {examType.charAt(0).toUpperCase() + examType.slice(1)} Exam
      </h1>
      
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Exam Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={examData.title}
              onChange={handleExamDataChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={examData.subject}
              onChange={handleExamDataChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          
          <div>
            <label htmlFor="grade" className="block text-sm font-medium text-gray-700 mb-1">
              Grade Level
            </label>
            <select
              id="grade"
              name="grade"
              value={examData.grade}
              onChange={handleExamDataChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            >
              <option value="">Select Grade</option>
              <option value="1">Grade 1</option>
              <option value="2">Grade 2</option>
              <option value="3">Grade 3</option>
              <option value="4">Grade 4</option>
              <option value="5">Grade 5</option>
              <option value="6">Grade 6</option>
              <option value="7">Grade 7</option>
              <option value="8">Grade 8</option>
              <option value="9">Grade 9</option>
              <option value="10">Grade 10</option>
              <option value="11">Grade 11</option>
              <option value="12">Grade 12</option>
              <option value="college">College</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="timeLimit" className="block text-sm font-medium text-gray-700 mb-1">
              Time Limit (minutes)
            </label>
            <input
              type="number"
              id="timeLimit"
              name="timeLimit"
              value={examData.timeLimit}
              onChange={handleExamDataChange}
              min="1"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
        </div>
        
        <div className="mb-6">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={examData.description}
            onChange={handleExamDataChange}
            rows={3}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <div className="border-t border-gray-200 pt-6">
          <h2 className="text-xl font-semibold mb-4">Questions</h2>
          {renderQuestionForm()}
        </div>
        
        <div className="mt-8 flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => router.push('/dashboard/data-entry')}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Create Exam
          </button>
        </div>
      </form>
    </div>
  );
}