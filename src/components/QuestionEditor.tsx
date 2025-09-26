'use client';

import React from 'react';
import { FileText as FileIcon, BarChart3, Mic } from 'lucide-react';

interface BaseQuestion {
  question: string;
  options?: string[];
  correctAnswer?: string;
  explanation?: string;
}

interface QuestionEditorProps {
  questionType: 'mcq' | 'written' | 'graph' | 'recording';
  question: BaseQuestion & Record<string, unknown>;
  onQuestionChange: (field: string, value: unknown) => void;
}

const QuestionEditor: React.FC<QuestionEditorProps> = ({ 
  questionType, 
  question, 
  onQuestionChange 
}) => {
  const handleOptionChange = (index: number, value: string) => {
    const currentOptions = Array.isArray(question.options) ? question.options : [];
    const newOptions = [...currentOptions];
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
              value={String(question.question || '')}
              onChange={(e) => onQuestionChange('question', e.target.value)}
              rows={3}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="اكتب السؤال هنا..."
            />
            <div className="text-xs text-gray-500 mt-1">
              {String(question.question || '').length}/500 حرف
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              خيارات الإجابة * (اختر الإجابة الصحيحة)
            </label>
            <div className="space-y-3">
              {(Array.isArray(question.options) ? question.options : []).map((option: string, index: number) => (
                <div key={index} className="flex items-center space-x-3 group">
                  <input
                    type="radio"
                    name="correct-answer"
                    checked={String(question.correctAnswer || '') === index.toString()}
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
              value={String((question as { explanation?: string }).explanation || '')}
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
              value={String(question.question || '')}
              onChange={(e) => onQuestionChange('question', e.target.value)}
              rows={4}
              maxLength={800}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="اكتب السؤال المقالي هنا..."
            />
            <div className="text-xs text-gray-500 mt-1">
              {String(question.question || '').length}/800 حرف
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              نموذج إجابة أو نقاط أساسية (اختياري)
            </label>
            <textarea
              value={String(question.correctAnswer || '')}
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
          <div className="flex items-center gap-3">
            <BarChart3 size={20} />
            <span className="text-sm text-gray-600">سؤال بياني</span>
          </div>
          <textarea
            value={String(question.question || '')}
            onChange={(e) => onQuestionChange('question', e.target.value)}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
          />
        </div>
      );

    case 'recording':
      return (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Mic size={20} />
            <span className="text-sm text-gray-600">سؤال تسجيل</span>
          </div>
          <textarea
            value={String(question.question || '')}
            onChange={(e) => onQuestionChange('question', e.target.value)}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
          />
        </div>
      );

    default:
      return null;
  }
};

export default QuestionEditor;
