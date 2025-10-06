'use client';

import { useState } from 'react';

interface RecordingQuestion {
  id: string;
  text: string;
  marks: number;
  maxDuration: number; // in seconds
  recordingType: 'audio' | 'video';
  expectedAnswer?: string;
}

export default function RecordingQuestionForm() {
  const [questions, setQuestions] = useState<RecordingQuestion[]>([
    {
      id: '1',
      text: '',
      marks: 10,
      maxDuration: 60,
      recordingType: 'audio',
      expectedAnswer: ''
    }
  ]);

  const addQuestion = () => {
    const newId = (questions.length + 1).toString();
    setQuestions([
      ...questions,
      {
        id: newId,
        text: '',
        marks: 10,
        maxDuration: 60,
        recordingType: 'audio',
        expectedAnswer: ''
      }
    ]);
  };

  const removeQuestion = (id: string) => {
    if (questions.length > 1) {
      setQuestions(questions.filter(q => q.id !== id));
    }
  };

  const updateQuestion = (id: string, field: keyof RecordingQuestion, value: string | number | RecordingQuestion['recordingType']) => {
    setQuestions(questions.map(q => {
      if (q.id === id) {
        return { ...q, [field]: field === 'maxDuration' ? Number(value) : value };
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
              rows={3}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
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
              <label htmlFor={`recordingType-${question.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                Recording Type
              </label>
              <select
                id={`recordingType-${question.id}`}
                value={question.recordingType}
                onChange={(e) => updateQuestion(question.id, 'recordingType', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="audio">Audio</option>
                <option value="video">Video</option>
              </select>
            </div>
            
            <div>
              <label htmlFor={`maxDuration-${question.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                Max Duration (seconds)
              </label>
              <input
                type="number"
                id={`maxDuration-${question.id}`}
                value={question.maxDuration}
                onChange={(e) => updateQuestion(question.id, 'maxDuration', e.target.value)}
                min="5"
                max="300"
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
          </div>
          
          <div className="mb-4">
            <label htmlFor={`answer-${question.id}`} className="block text-sm font-medium text-gray-700 mb-1">
              Expected Answer/Evaluation Criteria (Optional)
            </label>
            <textarea
              id={`answer-${question.id}`}
              value={question.expectedAnswer}
              onChange={(e) => updateQuestion(question.id, 'expectedAnswer', e.target.value)}
              rows={3}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  {question.recordingType === 'audio' ? (
                    <>Students will need to allow microphone access to answer this question.</>
                  ) : (
                    <>Students will need to allow camera and microphone access to answer this question.</>
                  )}
                </p>
              </div>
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