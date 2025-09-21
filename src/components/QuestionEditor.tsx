'use client';

import React from 'react';
import { FileText, Edit, BarChart3, Mic } from 'lucide-react';

interface QuestionEditorProps {
  questionType: string;
  question: any;
  onQuestionChange: (field: string, value: any) => void;
}

const QuestionEditor: React.FC<QuestionEditorProps> = ({ 
  questionType, 
  question, 
  onQuestionChange 
}) => {
  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...question.options];
    newOptions[index] = value;
    onQuestionChange('options', newOptions);
  };

  const handleCorrectAnswerChange = (index: string) => {
    onQuestionChange('correctAnswer', index);
  };

  switch (questionType) {
    case 'mcq':
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              نص السؤال *
            </label>
            <textarea
              value={question.question}
              onChange={(e) => onQuestionChange('question', e.target.value)}
              rows={3}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="اكتب السؤال هنا..."
            />
            <div className="text-xs text-gray-500 mt-1">
              {question.question.length}/500 حرف
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              خيارات الإجابة * (اختر الإجابة الصحيحة)
            </label>
            <div className="space-y-3">
              {question.options.map((option: string, index: number) => (
                <div key={index} className="flex items-center space-x-3 group">
                  <input
                    type="radio"
                    name="correct-answer"
                    checked={question.correctAnswer === index.toString()}
                    onChange={() => handleCorrectAnswerChange(index.toString())}
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent group-hover:border-gray-400 transition-colors"
                    placeholder={`الخيار ${index + 1}`}
                    maxLength={100}
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              شرح الإجابة (اختياري)
            </label>
            <textarea
              value={question.explanation}
              onChange={(e) => onQuestionChange('explanation', e.target.value)}
              rows={2}
              maxLength={300}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="اشرح لماذا هذه هي الإجابة الصحيحة..."
            />
          </div>
        </div>
      );

    case 'written':
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              السؤال المقالي *
            </label>
            <textarea
              value={question.question}
              onChange={(e) => onQuestionChange('question', e.target.value)}
              rows={4}
              maxLength={800}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="اكتب السؤال المقالي هنا..."
            />
            <div className="text-xs text-gray-500 mt-1">
              {question.question.length}/800 حرف
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              نموذج إجابة أو نقاط أساسية (اختياري)
            </label>
            <textarea
              value={question.correctAnswer}
              onChange={(e) => onQuestionChange('correctAnswer', e.target.value)}
              rows={3}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="اكتب نموذج الإجابة أو النقاط الأساسية..."
            />
          </div>
        </div>
      );

    case 'graph':
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              السؤال البياني *
            </label>
            <textarea
              value={question.question}
              onChange={(e) => onQuestionChange('question', e.target.value)}
              rows={3}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="اكتب السؤال المتعلق بالرسم البياني..."
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              رفع الرسم البياني أو الصورة
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                id="graph-upload"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    onQuestionChange('imageFile', file);
                  }
                }}
              />
              <label htmlFor="graph-upload" className="cursor-pointer">
                <BarChart3 size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600 mb-2">اسحب وأفلت الصورة هنا، أو انقر للتصفح</p>
                <p className="text-xs text-gray-500 mb-4">PNG, JPG, GIF حتى 10MB</p>
                <div className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors inline-block">
                  اختيار ملف
                </div>
              </label>
            </div>
            {question.imageFile && (
              <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-green-800">
                    تم رفع: {question.imageFile.name}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الإجابة المتوقعة أو التفسير
            </label>
            <textarea
              value={question.correctAnswer}
              onChange={(e) => onQuestionChange('correctAnswer', e.target.value)}
              rows={3}
              maxLength={400}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="اكتب التفسير المتوقع أو الإجابة النموذجية..."
            />
          </div>
        </div>
      );

    case 'recording':
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              السؤال الصوتي *
            </label>
            <textarea
              value={question.question}
              onChange={(e) => onQuestionChange('question', e.target.value)}
              rows={3}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="اكتب السؤال الذي سيجيب عليه الطالب صوتياً..."
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                مدة التسجيل المسموحة
              </label>
              <select 
                value={question.recordingDuration || 60}
                onChange={(e) => onQuestionChange('recordingDuration', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value={30}>30 ثانية</option>
                <option value={60}>دقيقة واحدة</option>
                <option value={120}>دقيقتان</option>
                <option value={300}>5 دقائق</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                عدد المحاولات المسموحة
              </label>
              <select 
                value={question.attempts || 1}
                onChange={(e) => onQuestionChange('attempts', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value={1}>محاولة واحدة</option>
                <option value={2}>محاولتان</option>
                <option value={3}>3 محاولات</option>
              </select>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-start">
              <Mic className="text-orange-600 mt-0.5 ml-2 flex-shrink-0" size={16} />
              <div className="text-sm">
                <p className="text-orange-800 font-medium mb-1">ملاحظة مهمة:</p>
                <ul className="text-orange-700 space-y-1">
                  <li>• سيتمكن الطلاب من الاستماع لسؤالهم قبل التسجيل</li>
                  <li>• يمكن للطلاب معاينة تسجيلهم قبل الإرسال النهائي</li>
                  <li>• لا يمكن تعديل التسجيل بعد الإرسال</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              نقاط التقييم أو معايير الإجابة (اختياري)
            </label>
            <textarea
              value={question.correctAnswer}
              onChange={(e) => onQuestionChange('correctAnswer', e.target.value)}
              rows={3}
              maxLength={400}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="اكتب النقاط الأساسية أو معايير التقييم للإجابة الصوتية..."
            />
          </div>
        </div>
      );

    default:
      return (
        <div className="text-center py-12">
          <FileText size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-500">يرجى اختيار نوع السؤال أولاً</p>
        </div>
      );
  }
};

export default QuestionEditor;
