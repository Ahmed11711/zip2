'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Edit, 
  Trash2, 
  ChevronDown,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

// SEO-optimized interfaces with proper TypeScript
interface Exam {
  id: string;
  subject: string;
  paper: string;
  grade: number;
  month: string;
  questionNumbers: number;
  createdAt: string;
  status: 'active' | 'draft' | 'archived';
  difficulty: 'easy' | 'medium' | 'hard';
  description?: string;
}

interface FilterState {
  month: string;
  grade: string;
  topic: string;
  subject: string;
}

interface PaginationState {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
}
const ExamsPage: React.FC = () => {
  // State management
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filters, setFilters] = useState<FilterState>({
    month: '',
    grade: '',
    topic: '',
    subject: ''
  });
  const [pagination, setPagination] = useState<PaginationState>({
    currentPage: 1,
    itemsPerPage: 10,
    totalItems: 0
  });
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Mock data
  const mockExams: Exam[] = [
    { id: '1', subject: 'Math', paper: 'Paper 1', grade: 8, month: 'Sep', questionNumbers: 20, createdAt: '2024-09-01', status: 'active', difficulty: 'medium' },
    { id: '2', subject: 'History', paper: 'Paper 1', grade: 7, month: 'Sep', questionNumbers: 15, createdAt: '2024-09-02', status: 'active', difficulty: 'easy' },
    { id: '3', subject: 'Science', paper: 'Paper 3', grade: 6, month: 'Sep', questionNumbers: 14, createdAt: '2024-09-03', status: 'active', difficulty: 'hard' },
    { id: '4', subject: 'English', paper: 'Paper 4', grade: 5, month: 'Sep', questionNumbers: 25, createdAt: '2024-09-04', status: 'active', difficulty: 'medium' },
    { id: '5', subject: 'Math', paper: 'Paper 5', grade: 4, month: 'Sep', questionNumbers: 30, createdAt: '2024-09-05', status: 'active', difficulty: 'easy' },
    { id: '6', subject: 'Math', paper: 'Paper 6', grade: 5, month: 'Sep', questionNumbers: 18, createdAt: '2024-09-06', status: 'active', difficulty: 'medium' },
    { id: '7', subject: 'Art', paper: 'Paper 7', grade: 5, month: 'Sep', questionNumbers: 5, createdAt: '2024-09-07', status: 'active', difficulty: 'easy' },
    { id: '8', subject: 'Art', paper: 'Paper 8', grade: 5, month: 'Sep', questionNumbers: 10, createdAt: '2024-09-08', status: 'active', difficulty: 'medium' },
    { id: '9', subject: 'English', paper: 'Paper 9', grade: 7, month: 'Sep', questionNumbers: 25, createdAt: '2024-09-09', status: 'active', difficulty: 'hard' },
    { id: '10', subject: 'Art', paper: 'Paper 10', grade: 2, month: 'Sep', questionNumbers: 20, createdAt: '2024-09-10', status: 'active', difficulty: 'easy' },
    { id: '11', subject: 'Science', paper: 'Paper 11', grade: 9, month: 'Sep', questionNumbers: 8, createdAt: '2024-09-11', status: 'active', difficulty: 'hard' },
    { id: '12', subject: 'Art', paper: 'Paper 12', grade: 9, month: 'Sep', questionNumbers: 15, createdAt: '2024-09-12', status: 'active', difficulty: 'medium' }
  ];

  // Load data on component mount
  useEffect(() => {
    const loadExams = async (): Promise<void> => {
      try {
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));
        setExams(mockExams);
        setPagination(prev => ({ ...prev, totalItems: mockExams.length }));
      } catch (error) {
        console.error('Error loading exams:', error);
      } finally {
        setLoading(false);
      }
    };

    loadExams();
  }, []);


  const filteredExams = useMemo((): Exam[] => {
    return exams.filter(exam => {
      const matchesMonth = !filters.month || exam.month === filters.month;
      const matchesGrade = !filters.grade || exam.grade.toString() === filters.grade;
      const matchesSubject = !filters.subject || exam.subject === filters.subject;
      const matchesTopic = !filters.topic || exam.subject.toLowerCase().includes(filters.topic.toLowerCase());
      
      return matchesMonth && matchesGrade && matchesSubject && matchesTopic;
    });
  }, [exams, filters]);


  const paginatedExams = useMemo((): Exam[] => {
    const startIndex = (pagination.currentPage - 1) * pagination.itemsPerPage;
    const endIndex = startIndex + pagination.itemsPerPage;
    return filteredExams.slice(startIndex, endIndex);
  }, [filteredExams, pagination.currentPage, pagination.itemsPerPage]);


  const uniqueMonths = useMemo(() => [...new Set(exams.map(exam => exam.month))], [exams]);
  const uniqueGrades = useMemo(() => [...new Set(exams.map(exam => exam.grade.toString()))].sort(), [exams]);
  const uniqueSubjects = useMemo(() => [...new Set(exams.map(exam => exam.subject))], [exams]);

  // Filter handlers
  const handleFilterChange = (filterType: keyof FilterState, value: string): void => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
    setPagination(prev => ({ ...prev, currentPage: 1 })); // Reset to first page
  };

  // Pagination handlers
  const handlePageChange = (page: number): void => {
    setPagination(prev => ({ ...prev, currentPage: page }));
  };

  const totalPages = Math.ceil(filteredExams.length / pagination.itemsPerPage);

  // Action handlers
  const handleEdit = (examId: string): void => {
    console.log('Editing exam:', examId);
    // Navigation logic would go here
  };

  const handleDelete = async (examId: string): Promise<void> => {
    try {
      const updatedExams = exams.filter(exam => exam.id !== examId);
      setExams(updatedExams);
      setPagination(prev => ({ ...prev, totalItems: updatedExams.length }));
      setConfirmDeleteId(null);
    } catch (error) {
      console.error('Error deleting exam:', error);
    }
  };

  // Custom Select Component
  const CustomSelect: React.FC<{
    value: string;
    onChange: (value: string) => void;
    options: string[];
    placeholder: string;
    'aria-label': string;
  }> = ({ value, onChange, options, placeholder, 'aria-label': ariaLabel }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div className="relative" role="combobox" aria-expanded={isOpen} aria-label={ariaLabel}>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-4 py-2 text-left bg-white border border-gray-200 rounded-lg hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          aria-haspopup="listbox"
        >
          <div className="flex items-center justify-between">
            <span className={`text-sm ${value ? 'text-gray-900' : 'text-gray-500'}`}>
              {value || placeholder}
            </span>
            <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </div>
        </button>
        
        {isOpen && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
            <button
              type="button"
              onClick={() => {
                onChange('');
                setIsOpen(false);
              }}
              className="w-full px-4 py-2 text-left text-sm text-gray-500 hover:bg-gray-50"
            >
              {placeholder}
            </button>
            {options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
                className="w-full px-4 py-2 text-left text-sm text-gray-900 hover:bg-gray-50"
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" role="status" aria-label="Loading exams">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading exams...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
 

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8" role="main">
        {/* Page Header */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Recently Added Exams</h2>
          {/* Filters aligned with title */}
          <div className="mt-4 md:mt-0 flex items-center gap-3" role="region" aria-label="Exam filters">
            <select
              value={filters.month}
              onChange={(e) => handleFilterChange('month', e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              aria-label="Filter by month"
            >
              <option value="">Month</option>
              {uniqueMonths.map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
            <select
              value={filters.grade}
              onChange={(e) => handleFilterChange('grade', e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              aria-label="Filter by grade"
            >
              <option value="">Grade</option>
              {uniqueGrades.map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
            <select
              value={filters.subject}
              onChange={(e) => handleFilterChange('subject', e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              aria-label="Filter by subject"
            >
              <option value="">Subjects</option>
              {uniqueSubjects.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>



        

        {/* Exams Table */}
        <section className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden" aria-label="Exams list">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200" role="table">
              <thead className="bg-gray-50">
                <tr role="row">
                  <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Subject
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Paper
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Grade
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Month
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Question Numbers
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedExams.map((exam, index) => (
                  <tr key={exam.id} role="row" className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900" role="cell">
                      {exam.subject}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600" role="cell">
                      {exam.paper}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900" role="cell">
                      {exam.grade}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600" role="cell">
                      {exam.month}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900" role="cell">
                      {exam.questionNumbers}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm" role="cell">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleEdit(exam.id)}
                          className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                          title={`Edit ${exam.subject} ${exam.paper}`}
                          aria-label={`Edit ${exam.subject} ${exam.paper}`}
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => setConfirmDeleteId(exam.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title={`Delete ${exam.subject} ${exam.paper}`}
                          aria-label={`Delete ${exam.subject} ${exam.paper}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="bg-white px-4 py-3 border-t border-gray-200 sm:px-6" role="navigation" aria-label="Pagination">
              <div className="flex items-center justify-between">
                <div className="flex-1 flex justify-between sm:hidden">
                  <button
                    onClick={() => handlePageChange(Math.max(1, pagination.currentPage - 1))}
                    disabled={pagination.currentPage === 1}
                    className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => handlePageChange(Math.min(totalPages, pagination.currentPage + 1))}
                    disabled={pagination.currentPage === totalPages}
                    className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
                <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-gray-700">
                      Showing{' '}
                      <span className="font-medium">
                        {(pagination.currentPage - 1) * pagination.itemsPerPage + 1}
                      </span>{' '}
                      to{' '}
                      <span className="font-medium">
                        {Math.min(pagination.currentPage * pagination.itemsPerPage, filteredExams.length)}
                      </span>{' '}
                      of{' '}
                      <span className="font-medium">{filteredExams.length}</span> results
                    </p>
                  </div>
                  <div>
                    <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                      <button
                        onClick={() => handlePageChange(Math.max(1, pagination.currentPage - 1))}
                        disabled={pagination.currentPage === 1}
                        className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <span className="sr-only">Previous</span>
                        <ChevronLeft size={16} />
                      </button>
                      {[...Array(Math.min(5, totalPages))].map((_, index) => {
                        const pageNumber = pagination.currentPage <= 3 
                          ? index + 1 
                          : Math.max(1, Math.min(totalPages - 4, pagination.currentPage - 2)) + index;
                        
                        if (pageNumber > totalPages) return null;
                        
                        return (
                          <button
                            key={pageNumber}
                            onClick={() => handlePageChange(pageNumber)}
                            className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                              pagination.currentPage === pageNumber
                                ? 'z-10 bg-purple-50 border-purple-500 text-purple-600'
                                : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                            }`}
                          >
                            {pageNumber}
                          </button>
                        );
                      })}
                      <button
                        onClick={() => handlePageChange(Math.min(totalPages, pagination.currentPage + 1))}
                        disabled={pagination.currentPage === totalPages}
                        className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <span className="sr-only">Next</span>
                        <ChevronRight size={16} />
                      </button>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

       
      </main>

    
      {confirmDeleteId && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
        >
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 size={24} className="text-red-600" />
              </div>
              <h3 id="delete-modal-title" className="text-xl font-semibold text-gray-900 mb-2">
                Delete Exam
              </h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete this exam? This action cannot be undone, and all related data will be permanently removed.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setConfirmDeleteId(null)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(confirmDeleteId)}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Yes, Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamsPage;