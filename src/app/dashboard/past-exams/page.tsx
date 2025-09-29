'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ChevronDown, Edit, Trash2 } from 'lucide-react';
import Swal from 'sweetalert2';
import { useFetchExams, useDeleteExam } from '@/hooks/useExams';
import { useLookups } from '@/hooks/useLookups';

// Types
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
}

interface FilterState {
  month: string;
  grade: string;
  topic: string;
  subject: string;
}

// SweetAlert2 helper functions
const showAlert = {
  success: (title: string, text?: string) => {
    return Swal.fire({
      icon: 'success',
      title,
      text,
      confirmButtonColor: '#8B5CF6',
      timer: 3000,
      timerProgressBar: true,
      showConfirmButton: false
    });
  },
  error: (title: string, text?: string) => {
    return Swal.fire({
      icon: 'error',
      title,
      text,
      confirmButtonColor: '#EF4444'
    });
  },
  warning: (title: string, text?: string) => {
    return Swal.fire({
      icon: 'warning',
      title,
      text,
      confirmButtonColor: '#F59E0B'
    });
  },
  confirm: async (title: string, text?: string): Promise<boolean> => {
    const result = await Swal.fire({
      icon: 'question',
      title,
      text,
      showCancelButton: true,
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
      reverseButtons: true
    });
    return result.isConfirmed;
  },
  info: (title: string, text?: string) => {
    return Swal.fire({
      icon: 'info',
      title,
      text,
      confirmButtonColor: '#8B5CF6'
    });
  }
};

// Constants
const FILTER_OPTIONS = {
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
};

// Data from API

const FilterSelect = React.memo<{
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
  ariaLabel: string;
}>(({ value, onChange, options, placeholder, ariaLabel }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleChange = useCallback((newValue: string) => {
    onChange(newValue);
    setIsOpen(false);
  }, [onChange]);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-4 py-2.5 text-left bg-white border border-gray-200 rounded-full hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm min-w-[100px]"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
      >
        <span className={value ? 'text-gray-900' : 'text-gray-500'}>
          {value || placeholder}
        </span>
        <ChevronDown 
          size={16} 
          className={`ml-2 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
            <button
              type="button"
              onClick={() => handleChange('')}
              className="w-full px-4 py-2 text-left text-sm text-gray-500 hover:bg-gray-50"
            >
              {placeholder}
            </button>
            {options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => handleChange(option)}
                className="w-full px-4 py-2 text-left text-sm text-gray-900 hover:bg-gray-50"
              >
                {option}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
});

FilterSelect.displayName = 'FilterSelect';

const ExamActions = React.memo<{
  examId: string;
  examSubject: string;
  onEdit: (id: string) => void;
  onDelete: (id: string, subject: string) => void;
}>(({ examId, examSubject, onEdit, onDelete }) => {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onEdit(examId)}
        className="w-10 h-10 bg-purple-50 hover:bg-purple-100 text-purple-600 rounded-md flex items-center justify-center transition-colors"
        aria-label="Edit exam"
        title="Edit exam"
      >
        <Edit size={16} />
      </button>
      <button
        onClick={() => onDelete(examId, examSubject)}
        className="w-10 h-10 bg-red-50 hover:bg-red-100 text-red-600 rounded-md flex items-center justify-center transition-colors"
        aria-label="Delete exam"
        title="Delete exam"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
});

ExamActions.displayName = 'ExamActions';

// Table Row Component
const ExamRow = React.memo<{
  exam: Exam;
  showCreatedAt?: boolean;
  onEdit: (id: string) => void;
  onDelete: (id: string, subject: string) => void;
}>(({ exam, onEdit, onDelete }) => {
  return (
    <div className="grid grid-cols-6 gap-4 px-8 py-4 hover:bg-gray-50 transition-colors">
      <div className="text-sm font-medium text-gray-900">{exam.subject}</div>
      <div className="text-sm text-gray-600">{exam.paper}</div>
      <div className="text-sm text-gray-900">{exam.grade}</div>
      <div className="text-sm text-gray-600">
       {exam.month}
      </div>
      <div className="text-sm text-gray-900">{exam.questionNumbers}</div>
      <ExamActions    
        examId={exam.id} 
        examSubject={exam.subject}
        onEdit={onEdit} 
        onDelete={onDelete} 
      />
    </div>
  );
});

ExamRow.displayName = 'ExamRow';

// Filter Bar Component
const FilterBar = React.memo<{
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: string) => void;
}>(({ filters, onFilterChange }) => {
  const { subjects, grades } = useLookups();
  const subjectOptions = subjects.map(s => s.name || s.title || `Subject ${s.id}`);
  const gradeOptions = grades.map(g => g.name);
  const topicOptions: string[] = [];
  return (
    <div className="flex items-center gap-3 flex-wrap">
      <FilterSelect
        value={filters.month}
        onChange={(value) => onFilterChange('month', value)}
        options={FILTER_OPTIONS.months}
        placeholder="Month"
        ariaLabel="Filter by month"
      />
      <FilterSelect
        value={filters.grade}
        onChange={(value) => onFilterChange('grade', value)}
        options={gradeOptions}
        placeholder="Grade"
        ariaLabel="Filter by grade"
      />
      <FilterSelect
        value={filters.subject}
        onChange={(value) => onFilterChange('subject', value)}
        options={subjectOptions}
        placeholder="Subjects"
        ariaLabel="Filter by subject"
      />
      <FilterSelect
        value={filters.topic}
        onChange={(value) => onFilterChange('topic', value)}
        options={topicOptions}
        placeholder="Topic"
        ariaLabel="Filter by topic"
      />
    </div>
  );
});

FilterBar.displayName = 'FilterBar';

const NavigationPills = React.memo<{
  currentPath: string;
}>(({ currentPath }) => {
  const isExamsPage = currentPath === '/dashboard/data-entry/exams';
  const isPastExamsPage = currentPath === '/dashboard/past-exams';

  return (
    <div className="bg-white rounded-full border border-gray-200 shadow-sm w-80 h-14">
      <div className="flex items-center p-1 h-full">
        <Link
          href="/dashboard/data-entry/exams"
          className={`flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-200 flex-1 justify-center ${
            isExamsPage ? 'bg-purple-600 text-white' : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 3H10V10H3V3Z"/>
            <path d="M14 3H21V10H14V3Z"/>
            <path d="M3 14H10V21H3V14Z"/>
            <path d="M14 14H21V21H14V14Z"/>
          </svg>
          <span className="font-medium">Dashboard</span>
        </Link>

        <Link
          href="/dashboard/past-exams"
          className={`flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-200 flex-1 justify-center ${
            isPastExamsPage ? 'bg-purple-600 text-white' : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14 2H6C5.44772 2 5 2.44772 5 3V21C5 21.5523 5.44772 22 6 22H18C18.5523 22 19 21.5523 19 21V8L14 2Z"/>
          </svg>
          <span className="font-medium">Past Exams</span>
        </Link>
      </div>
    </div>
  );
});

NavigationPills.displayName = 'NavigationPills';

// Main Dashboard Component
export default function DashboardNav() {
  const pathname = usePathname();
  const isExamsPage = pathname === '/dashboard/data-entry/exams';
  const isPastExamsPage = pathname === '/dashboard/past-exams';
  
  const [filters, setFilters] = useState<FilterState>({
    month: '',
    grade: '',
    topic: '',
    subject: ''
  });

  const [page, setPage] = useState<number>(1);
  const pageSize = 10;
  const [refreshIndex, setRefreshIndex] = useState<number>(0);

  const { subjects, grades } = useLookups();
  const queryParams = useMemo(() => {
    const params: Record<string, unknown> = { page, page_size: pageSize };
    if (filters.subject) {
      const match = subjects.find(s => (s.name || s.title) === filters.subject);
      if (match) params.subject = match.id;
    }
    if (filters.grade) {
      const match = grades.find(g => g.name === filters.grade);
      if (match) params.grade = match.id;
    }
    if (filters.topic) params.topic = filters.topic;
    if (filters.month) params.month = filters.month;
    if (isPastExamsPage) params.status = 'past';
    params._r = refreshIndex;
    return params;
  }, [page, pageSize, filters, isPastExamsPage, refreshIndex, subjects, grades]);

  const { data, loading, error } = useFetchExams(queryParams);
  const { mutate: deleteExamApi } = useDeleteExam();

  const apiExams: Exam[] = useMemo(() => {
    const results = (data?.results || []) as Array<{ id: string | number; subject?: string; title?: string; paper?: string; paper_label?: string; grade?: number | string; date?: string; year?: number | string; month?: string; questionCount?: number; question_numbers?: number; items_count?: number; createdAt?: string; created_at?: string; status?: string; difficulty?: string }>;
    return results.map((it) => {
      const d = it.date ? new Date(it.date) : undefined;
      const month = it.month || (d ? FILTER_OPTIONS.months[d.getMonth()] : '');
      let subjectLabel = it.subject || it.title || '';
      if (!subjectLabel && typeof (it as any).subject === 'number') {
        const found = subjects.find(s => s.id === (it as any).subject);
        if (found) subjectLabel = found.name || found.title || String(found.id);
      }
      return {
        id: String(it.id),
        subject: subjectLabel,
        paper: it.paper || it.paper_label || '',
        grade: typeof it.grade === 'number' ? it.grade : Number(it.grade ?? 0),
        month,
        questionNumbers: it.items_count ?? it.questionCount ?? it.question_numbers ?? 0,
        createdAt: it.createdAt || it.created_at || '',
        status: it.status || 'active',
        difficulty: it.difficulty || 'medium'
      } as Exam;
    });
  }, [data, subjects]);

  const handleFilterChange = useCallback((key: keyof FilterState, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleEdit = useCallback(async (examId: string) => {
    await showAlert.info('Edit Exam', `Editing exam ${examId}`);
    console.log('Editing exam:', examId);
  }, []);

  const handleDelete = useCallback(async (examId: string, subject: string) => {
    try {
      const confirmed = await showAlert.confirm(
        'Delete Exam?', 
        `Are you sure you want to delete this ${subject} exam? This action cannot be undone, and all related data will be permanently removed.`
      );
      
      if (confirmed) {
        Swal.fire({
          title: 'Deleting...',
          text: 'Please wait while we delete the exam.',
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          }
        });

        await deleteExamApi(examId);
        setRefreshIndex((x) => x + 1);
        
        await showAlert.success(
          'Deleted!', 
          `The ${subject} exam has been successfully deleted.`
        );
        
        console.log('Exam deleted successfully:', examId);
      }
    } catch (error) {
      await showAlert.error(
        'Delete Failed', 
        'There was an error deleting the exam. Please try again.'
      );
      
      console.error('Error deleting exam:', error);
    }
  }, [deleteExamApi]);

  if (!isExamsPage && !isPastExamsPage) {
    return null;
  }

  const pageTitle = isExamsPage ? 'Recently Added Exams' : 'Past Exams ';
  const showCreatedAt = isPastExamsPage;

  return (
    <div className="min-h-screen bg-gray-50">
        <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-8 py-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <h2 className="text-2xl font-bold text-gray-900">{pageTitle}</h2>
            <FilterBar filters={filters} onFilterChange={handleFilterChange} />
          </div>
          
          {/* Table Headers */}
          <div className="border-t border-gray-200">
            <div className="bg-gray-50 px-8 py-4">
              <div className="grid grid-cols-6 gap-4 text-xs font-medium text-gray-500 tracking-wider">
                <div>Subject</div>
                <div>Paper</div>
                <div>Grade</div>
                <div>Month</div>
                <div>Question Numbers</div>
                <div>Action</div>
              </div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-200">
            {loading ? (
              <div className="px-8 py-12 text-center">
                <div className="text-gray-500">Loading exams...</div>
              </div>
            ) : error ? (
              <div className="px-8 py-12 text-center">
                <div className="text-red-500 mb-2">{error}</div>
                <button onClick={() => setRefreshIndex((x) => x + 1)} className="text-sm text-purple-600 hover:underline">Retry</button>
              </div>
            ) : apiExams.length > 0 ? (
              apiExams.map((exam) => (
                <ExamRow
                  key={exam.id}
                  exam={exam}
                  showCreatedAt={showCreatedAt}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))
            ) : (
              <div className="px-8 py-12 text-center">
                <div className="text-gray-400 mb-2">No exams found matching your filters</div>
                <div className="text-sm text-gray-500">Try adjusting your filter criteria</div>
              </div>
            )}
          </div>

          <div className="px-8 py-4 border-t border-gray-100 flex items-center justify-between">
            <div className="text-sm text-gray-500">Page {page}{data?.count ? ` of ${Math.ceil((data.count || 0) / pageSize)}` : ''}</div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={loading || page <= 1}
                className={`px-3 py-1.5 rounded-md text-sm border ${loading || page <= 1 ? 'text-gray-300 border-gray-200' : 'text-gray-700 border-gray-300 hover:bg-gray-50'}`}
              >
                Previous
              </button>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={loading || (!data?.next && (data?.count ? page >= Math.ceil((data.count || 0) / pageSize) : false))}
                className={`px-3 py-1.5 rounded-md text-sm border ${loading || (!data?.next && (data?.count ? page >= Math.ceil((data.count || 0) / pageSize) : false)) ? 'text-gray-300 border-gray-200' : 'text-gray-700 border-gray-300 hover:bg-gray-50'}`}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}