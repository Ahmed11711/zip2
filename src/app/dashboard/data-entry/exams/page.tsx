'use client';

import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Search,
  Filter
} from 'lucide-react';
import { useRouter } from 'next/navigation';

// ==========================================
// EXAM LIST PAGE - Shows saved exams
// ==========================================

interface Exam {
  id: string;
  title: string;
  subject: string;
  duration: number;
  difficulty: string;
  description: string;
  totalQuestions: number;
  totalPoints: number;
  createdAt: string;
  status: string;
}

const ExamsPage = () => {
  const router = useRouter();
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubject, setFilterSubject] = useState('');

  // Load exams from localStorage (test mode)
  useEffect(() => {
    const loadExams = () => {
      try {
        const savedExams = localStorage.getItem('saved_exams');
        if (savedExams) {
          const parsedExams = JSON.parse(savedExams);
          setExams(parsedExams);
        }
      } catch (error) {
        console.error('Error loading exams:', error);
      } finally {
        setLoading(false);
      }
    };

    loadExams();
  }, []);

  // ==========================================
  // TODO: REPLACE WITH ACTUAL API CALL
  // ==========================================
 
  const handleDeleteExam = (examId: string) => {
    if (window.confirm('Are you sure you want to delete this exam?')) {
      try {
        const updatedExams = exams.filter(exam => exam.id !== examId);
        setExams(updatedExams);
        localStorage.setItem('saved_exams', JSON.stringify(updatedExams));
      } catch (error) {
        console.error('Error deleting exam:', error);
      }
    }
  };

  const handleViewExam = (examId: string) => {
    // TODO: Navigate to exam preview page
    console.log('Viewing exam:', examId);
  };

  const handleEditExam = (examId: string) => {
    // TODO: Navigate to exam edit page
    console.log('Editing exam:', examId);
  };

  const filteredExams = exams.filter(exam => {
    const matchesSearch = exam.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = !filterSubject || exam.subject === filterSubject;
    return matchesSearch && matchesFilter;
  });

  const subjects = [...new Set(exams.map(exam => exam.subject))];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-50 border-green-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'hard': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'Easy';
      case 'medium': return 'Medium';
      case 'hard': return 'Hard';
      default: return 'Unknown';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading exams...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Search and Filter */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search exams..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pr-10 pl-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="relative">
              <Filter className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <select
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value)}
                className="w-full pr-10 pl-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="">All subjects</option>
                {subjects.map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center text-sm text-gray-500">
              {filteredExams.length} exams
            </div>
          </div>
        </div>

        {/* Exams table similar to provided image */}
        {filteredExams.length === 0 ? (
          <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-100 text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No exams</h3>
            <p className="text-gray-600 mb-6">Create your first exam</p>
            <button
              onClick={() => router.push('/dashboard/data-entry')}
              className="px-6 py-3 rounded-lg transition-colors"
              style={{ backgroundColor: '#5D1555', color: '#fff' }}
            >
              Create first exam
            </button>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Questions</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Difficulty</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredExams.map((exam) => (
                  <tr key={exam.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{exam.subject}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{exam.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">9</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{exam.totalQuestions}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full border ${getDifficultyColor(exam.difficulty)}`}>
                        {getDifficultyLabel(exam.difficulty)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex items-center space-x-2">
                        <button onClick={() => handleEditExam(exam.id)} className="p-2 rounded hover:bg-gray-100" title="Edit">
                          <Edit size={16} />
                        </button>
                        <button onClick={() => handleViewExam(exam.id)} className="p-2 rounded hover:bg-gray-100" title="Preview">
                          <Eye size={16} />
                        </button>
                        <button onClick={() => handleDeleteExam(exam.id)} className="p-2 rounded hover:bg-red-50 text-red-600" title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default ExamsPage;
