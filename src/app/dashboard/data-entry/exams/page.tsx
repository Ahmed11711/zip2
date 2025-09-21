'use client';

import React, { useState, useEffect } from 'react';
import { Metadata } from 'next';
import { 
  Plus, 
  FileText, 
  Edit, 
  Trash2, 
  Eye, 
  Clock, 
  Users, 
  Target,
  BookOpen,
  Calendar,
  Search,
  Filter
} from 'lucide-react';
import { toast } from 'react-hot-toast';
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
        toast.error('خطأ في تحميل الامتحانات');
      } finally {
        setLoading(false);
      }
    };

    loadExams();
  }, []);

  // ==========================================
  // TODO: REPLACE WITH ACTUAL API CALL
  // ==========================================
  // API endpoint: GET /api/exams
  // Expected response: { success: true, data: Exam[] }

  const handleDeleteExam = (examId: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا الامتحان؟')) {
      try {
        const updatedExams = exams.filter(exam => exam.id !== examId);
        setExams(updatedExams);
        localStorage.setItem('saved_exams', JSON.stringify(updatedExams));
        toast.success('تم حذف الامتحان بنجاح');
      } catch (error) {
        console.error('Error deleting exam:', error);
        toast.error('خطأ في حذف الامتحان');
      }
    }
  };

  const handleViewExam = (examId: string) => {
    // TODO: Navigate to exam preview page
    console.log('Viewing exam:', examId);
    toast.info('عرض الامتحان (قريباً)');
  };

  const handleEditExam = (examId: string) => {
    // TODO: Navigate to exam edit page
    console.log('Editing exam:', examId);
    toast.info('تعديل الامتحان (قريباً)');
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
      case 'easy': return 'سهل';
      case 'medium': return 'متوسط';
      case 'hard': return 'صعب';
      default: return 'غير محدد';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">جاري تحميل الامتحانات...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">إدارة الامتحانات</h1>
              <p className="text-gray-600 mt-1">عرض وإدارة جميع الامتحانات المحفوظة</p>
            </div>
            
            <button
              onClick={() => router.push('/dashboard/data-entry')}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            >
              <Plus className="ml-2" size={20} />
              إضافة امتحان جديد
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Search and Filter */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="البحث في الامتحانات..."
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
                <option value="">جميع المواد</option>
                {subjects.map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center text-sm text-gray-500">
              <Users className="ml-1" size={16} />
              {filteredExams.length} امتحان
            </div>
          </div>
        </div>

        {/* Exams Grid */}
        {filteredExams.length === 0 ? (
          <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-100 text-center">
            <FileText size={64} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">لا توجد امتحانات</h3>
            <p className="text-gray-600 mb-6">لم يتم إنشاء أي امتحانات بعد</p>
            <button
              onClick={() => router.push('/dashboard/data-entry')}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              إنشاء أول امتحان
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExams.map((exam) => (
              <div key={exam.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                      {exam.title}
                    </h3>
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <BookOpen size={16} className="ml-1" />
                      {exam.subject}
                    </div>
                  </div>
                  
                  <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(exam.difficulty)}`}>
                    {getDifficultyLabel(exam.difficulty)}
                  </div>
                </div>

                {exam.description && (
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {exam.description}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="flex items-center text-gray-600">
                    <Clock size={16} className="ml-1" />
                    {exam.duration} دقيقة
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users size={16} className="ml-1" />
                    {exam.totalQuestions} سؤال
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Target size={16} className="ml-1" />
                    {exam.totalPoints} نقطة
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar size={16} className="ml-1" />
                    {new Date(exam.createdAt).toLocaleDateString('ar-EG')}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleViewExam(exam.id)}
                      className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      title="عرض الامتحان"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={() => handleEditExam(exam.id)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="تعديل الامتحان"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDeleteExam(exam.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="حذف الامتحان"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  
                  <span className="text-xs text-gray-500">
                    {exam.status === 'draft' ? 'مسودة' : 'منشور'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* API Implementation Notice */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-yellow-600 font-bold text-sm">!</span>
              </div>
            </div>
            <div className="mr-3">
              <h4 className="text-yellow-800 font-semibold mb-2">وضع الاختبار</h4>
              <p className="text-yellow-700 text-sm mb-2">
                هذه الصفحة تعمل حالياً في وضع الاختبار باستخدام localStorage. 
                عند إعداد API الخاص بك، قم بتحديث:
              </p>
              <ul className="text-yellow-700 text-sm space-y-1">
                <li>• استبدال localStorage بـ API calls</li>
                <li>• إضافة authentication</li>
                <li>• إضافة error handling محسن</li>
                <li>• إضافة pagination للامتحانات</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ExamsPage;
