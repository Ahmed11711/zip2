'use client';

import { useState } from 'react';

interface Option {
  id: string;
  text: string;
  isCorrect: boolean;
}

interface Question {
  id: string;
  text: string;
  marks: number;
  options: Option[];
}

export default function MCQQuestionForm() {
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: '1',
      text: '',
      marks: 5,
      options: [
        { id: '1-1', text: '', isCorrect: false },
        { id: '1-2', text: '', isCorrect: false },
        { id: '1-3', text: '', isCorrect: false },
        { id: '1-4', text: '', isCorrect: false }
      ]
    }
  ]);

  const addQuestion = () => {
    const newId = (questions.length + 1).toString();
    setQuestions([
      ...questions,
      {
        id: newId,
        text: '',
        marks: 5,
        options: [
          { id: `${newId}-1`, text: '', isCorrect: false },
          { id: `${newId}-2`, text: '', isCorrect: false },
          { id: `${newId}-3`, text: '', isCorrect: false },
          { id: `${newId}-4`, text: '', isCorrect: false }
        ]
      }
    ]);
  };

  const removeQuestion = (id: string) => {
    if (questions.length > 1) {
      setQuestions(questions.filter(q => q.id !== id));
    }
  };

  const updateQuestion = (id: string, field: keyof Question, value: string | number | Option[]) => {
    setQuestions(questions.map(q => {
      if (q.id === id) {
        return { ...q, [field]: value };
      }
      return q;
    }));
  };

  const addOption = (questionId: string) => {
    setQuestions(questions.map(q => {
      if (q.id === questionId) {
        const newOptionId = `${questionId}-${q.options.length + 1}`;
        return {
          ...q,
          options: [...q.options, { id: newOptionId, text: '', isCorrect: false }]
        };
      }
      return q;
    }));
  };

  const removeOption = (questionId: string, optionId: string) => {
    setQuestions(questions.map(q => {
      if (q.id === questionId && q.options.length > 2) {
        return {
          ...q,
          options: q.options.filter(opt => opt.id !== optionId)
        };
      }
      return q;
    }));
  };

  const updateOption = (questionId: string, optionId: string, field: keyof Option, value: string | boolean) => {
    setQuestions(questions.map(q => {
      if (q.id === questionId) {
        const updatedOptions = q.options.map(opt => {
          if (opt.id === optionId) {
            return { ...opt, [field]: value };
          }
          // If setting this option as correct, make sure others are not correct
          if (field === 'isCorrect' && value === true) {
            return { ...opt, isCorrect: opt.id === optionId };
          }
          return opt;
        });
        return { ...q, options: updatedOptions };
      }
      return q;
    }));
  };

  return (
    <div className="space-y-8">
      {questions.map((question, qIndex) => (
        <div key={question.id} className="bg-gray-50 p-4 rounded-md">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium">Question {qIndex + 1}</h3>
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
              rows={2}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          
          <div className="mb-4">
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
          
          <div className="mb-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Options (select one correct answer)
            </label>
            
            <div className="space-y-3">
              {question.options.map((option, oIndex) => (
                <div key={option.id} className="flex items-center space-x-3">
                  <input
                    type="radio"
                    id={`option-${option.id}`}
                    name={`correct-${question.id}`}
                    checked={option.isCorrect}
                    onChange={() => updateOption(question.id, option.id, 'isCorrect', true)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                    required
                  />
                  <input
                    type="text"
                    value={option.text}
                    onChange={(e) => updateOption(question.id, option.id, 'text', e.target.value)}
                    placeholder={`Option ${oIndex + 1}`}
                    className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => removeOption(question.id, option.id)}
                    className="text-red-600 hover:text-red-800"
                    disabled={question.options.length <= 2}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          <button
            type="button"
            onClick={() => addOption(question.id)}
            className="mt-2 text-sm text-blue-600 hover:text-blue-800 flex items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Add Option
          </button>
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