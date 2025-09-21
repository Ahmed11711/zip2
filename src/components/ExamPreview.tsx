'use client';

import React from 'react';
import { Clock, Users, Target, BookOpen, FileText, Edit, BarChart3, Mic } from 'lucide-react';

interface ExamPreviewProps {
  examData: {
    title: string;
    subject: string;
    duration: number;
    difficulty: string;
    description: string;
    instructions: string;
  };
  questions: Array<{
    id: number;
    type: string;
    question: string;
    points: number;
    options?: string[];
    correctAnswer?: string;
    explanation?: string;
  }>;
}

const ExamPreview: React.FC<ExamPreviewProps> = ({ examData, questions }) => {
  const getQuestionTypeIcon = (type: string) => {
    switch (type) {
      case 'mcq':
        return <FileText size={16} className="text-blue-600" />;
      case 'written':
        return <Edit size={16} className="text-green-600" />;
      case 'graph':
        return <BarChart3 size={16} className="text-purple-600" />;
      case 'recording':
        return <Mic size={16} className="text-orange-600" />;
      default:
        return <FileText size={16} className="text-gray-600" />;
    }
  };

  const getQuestionTypeLabel = (type: string) => {
    switch (type) {
      case 'mcq':
        return 'اختيار من متعدد';
      case 'written':
        return 'مقالي';
      case 'graph':
        return 'بياني';
      case 'recording':
        return 'تسجيل صوتي';
      default:
        return 'غير محدد';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'medium':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'hard':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'سهل';
      case 'medium':
        return 'متوسط';
      case 'hard':
        return 'صعب';
      default:
        return 'غير محدد';
    }
  };

  const totalPoints = questions.reduce((sum, q) => sum + q.points, 0);
  const estimatedTime = Math.ceil(questions.length * 2); // 2 minutes per question

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-sm border border-gray-200" dir="rtl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{examData.title}</h1>
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <div className="flex items-center">
            <BookOpen size={16} className="ml-1" />
            <span>{examData.subject}</span>
          </div>
          <div className="flex items-center">
            <Clock size={16} className="ml-1" />
            <span>{examData.duration} دقيقة</span>
          </div>
          <div className="flex items-center">
            <Users size={16} className="ml-1" />
            <span>{questions.length} سؤال</span>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(examData.difficulty)}`}>
            {getDifficultyLabel(examData.difficulty)}
          </div>
        </div>
      </div>

      {/* Description */}
      {examData.description && (
        <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">وصف الامتحان</h3>
          <p className="text-blue-800 text-sm leading-relaxed">{examData.description}</p>
        </div>
      )}

      {/* Instructions */}
      {examData.instructions && (
        <div className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h3 className="font-semibold text-yellow-900 mb-2">تعليمات الامتحان</h3>
          <p className="text-yellow-800 text-sm leading-relaxed whitespace-pre-line">{examData.instructions}</p>
        </div>
      )}

      {/* Exam Summary */}
      <div className="mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-gray-900">{questions.length}</div>
          <div className="text-sm text-gray-600">إجمالي الأسئلة</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-gray-900">{totalPoints}</div>
          <div className="text-sm text-gray-600">إجمالي النقاط</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-gray-900">{examData.duration}</div>
          <div className="text-sm text-gray-600">مدة الامتحان (دقيقة)</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-gray-900">{estimatedTime}</div>
          <div className="text-sm text-gray-600">الوقت المتوقع (دقيقة)</div>
        </div>
      </div>

      {/* Questions Preview */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">معاينة الأسئلة</h2>
        
        {questions.map((question, index) => (
          <div key={question.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-sm transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  س{index + 1}
                </span>
                <div className="flex items-center space-x-2">
                  {getQuestionTypeIcon(question.type)}
                  <span className="text-sm text-gray-600">{getQuestionTypeLabel(question.type)}</span>
                </div>
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {question.points} نقاط
                </span>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-medium text-gray-900 mb-2">السؤال:</h4>
              <p className="text-gray-700 leading-relaxed">{question.question}</p>
            </div>

            {/* MCQ Options */}
            {question.type === 'mcq' && question.options && (
              <div className="mb-4">
                <h5 className="font-medium text-gray-900 mb-2">الخيارات:</h5>
                <div className="space-y-2">
                  {question.options.map((option, optionIndex) => (
                    <div key={optionIndex} className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        question.correctAnswer === optionIndex.toString()
                          ? 'border-green-500 bg-green-100'
                          : 'border-gray-300'
                      }`}>
                        {question.correctAnswer === optionIndex.toString() && (
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        )}
                      </div>
                      <span className={`text-sm ${
                        question.correctAnswer === optionIndex.toString()
                          ? 'text-green-700 font-medium'
                          : 'text-gray-600'
                      }`}>
                        {option}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Explanation */}
            {question.explanation && (
              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <h5 className="font-medium text-gray-900 mb-1">التفسير:</h5>
                <p className="text-sm text-gray-700">{question.explanation}</p>
              </div>
            )}

            {/* Correct Answer for other types */}
            {question.type !== 'mcq' && question.correctAnswer && (
              <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <h5 className="font-medium text-green-900 mb-1">الإجابة النموذجية:</h5>
                <p className="text-sm text-green-800">{question.correctAnswer}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div>
            تم إنشاء المعاينة في {new Date().toLocaleDateString('ar-EG')}
          </div>
          <div>
            إجمالي النقاط: {totalPoints} | المدة المتوقعة: {estimatedTime} دقيقة
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamPreview;
