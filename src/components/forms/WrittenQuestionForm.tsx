'use client';

import { useState } from 'react';

interface Question {
  id: string;
  text: string;
  marks: number;
  expectedAnswer?: string;
}

export default function WrittenQuestionForm() {
  const [questions, setQuestions] = useState<Question[]>([
    { id: '1', text: '', marks: 10, expectedAnswer: '' }
  ]);

  const addQuestion = () => {
    const newId = (questions.length + 1).toString();
    setQuestions([...questions, { id: newId, text: '', marks: 10, expectedAnswer: '' }]);
  };

  const removeQuestion = (id: string) => {
    if (questions.length > 1) {
      setQuestions(questions.filter(q => q.id !== id));
    }
  };

  const updateQuestion = (id: string, field: keyof Question, value: string | number) => {
    setQuestions(questions.map(q => {
      if (q.id === id) {
        return { ...q, [field]: value };
      }
      return q;
    }));
  };

  return (
    <div className="space-y-6">
      {questions.map((question, index) => (
        <div key={question.id} className="bg-gray-50 p-4 rounded-md">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium">Question {index + 1}</h3>
            <button
              type="button"
              onClick={() => removeQuestion(question.id)}
              className="text-red-600 hover:text-red-800"
              disabled={questions.length === 1}
            >
              Remove
            </button>
          </div>
          
          <div className="mb-4">
            <label htmlFor={`question-${question.id}`} className="block text-sm font-medium text-gray-700 mb-1">
              Question Text
            </label>
            <textarea
              id={`question-${question.id}`}
              value={question.text}
              onChange={(e) => updateQuestion(question.id, 'text', e.target.value)}
              rows={3}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`marks-${question.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                Marks
              </label>
              <input
                type="number"
                id={`marks-${question.id}`}
                value={question.marks}
                onChange={(e) => updateQuestion(question.id, 'marks', parseInt(e.target.value))}
                min="1"
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div>
              <label htmlFor={`answer-${question.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                Expected Answer (Optional)
              </label>
              <textarea
                id={`answer-${question.id}`}
                value={question.expectedAnswer}
                onChange={(e) => updateQuestion(question.id, 'expectedAnswer', e.target.value)}
                rows={3}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      ))}
      
      <div className="flex justify-center">
        <button
          type="button"
          onClick={addQuestion}
          className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add Question
        </button>
      </div>
    </div>
  );
}