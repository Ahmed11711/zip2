'use client';

import { useState } from 'react';

interface GraphQuestion {
  id: string;
  text: string;
  marks: number;
  graphType: 'bar' | 'line' | 'pie' | 'scatter';
  dataPoints: { x: string; y: number }[];
  expectedAnswer?: string;
}

export default function GraphQuestionForm() {
  const [questions, setQuestions] = useState<GraphQuestion[]>([
    {
      id: '1',
      text: '',
      marks: 10,
      graphType: 'bar',
      dataPoints: [
        { x: 'A', y: 0 },
        { x: 'B', y: 0 },
        { x: 'C', y: 0 },
      ],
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
        graphType: 'bar',
        dataPoints: [
          { x: 'A', y: 0 },
          { x: 'B', y: 0 },
          { x: 'C', y: 0 },
        ],
        expectedAnswer: ''
      }
    ]);
  };

  const removeQuestion = (id: string) => {
    if (questions.length > 1) {
      setQuestions(questions.filter(q => q.id !== id));
    }
  };

  const updateQuestion = (id: string, field: keyof GraphQuestion, value: string | number | GraphQuestion['dataPoints'] | GraphQuestion['graphType']) => {
    setQuestions(questions.map(q => {
      if (q.id === id) {
        return { ...q, [field]: value };
      }
      return q;
    }));
  };

  const addDataPoint = (questionId: string) => {
    setQuestions(questions.map(q => {
      if (q.id === questionId) {
        const lastPoint = q.dataPoints[q.dataPoints.length - 1];
        const nextLabel = String.fromCharCode(lastPoint.x.charCodeAt(0) + 1);
        return {
          ...q,
          dataPoints: [...q.dataPoints, { x: nextLabel, y: 0 }]
        };
      }
      return q;
    }));
  };

  const removeDataPoint = (questionId: string, index: number) => {
    setQuestions(questions.map(q => {
      if (q.id === questionId && q.dataPoints.length > 2) {
        const newDataPoints = [...q.dataPoints];
        newDataPoints.splice(index, 1);
        return { ...q, dataPoints: newDataPoints };
      }
      return q;
    }));
  };

  const updateDataPoint = (questionId: string, index: number, field: 'x' | 'y', value: string | number) => {
    setQuestions(questions.map(q => {
      if (q.id === questionId) {
        const newDataPoints = [...q.dataPoints];
        newDataPoints[index] = { 
          ...newDataPoints[index], 
          [field]: field === 'y' ? Number(value) : value 
        };
        return { ...q, dataPoints: newDataPoints };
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
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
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
              <label htmlFor={`graphType-${question.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                Graph Type
              </label>
              <select
                id={`graphType-${question.id}`}
                value={question.graphType}
                onChange={(e) => updateQuestion(question.id, 'graphType', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="bar">Bar Chart</option>
                <option value="line">Line Chart</option>
                <option value="pie">Pie Chart</option>
                <option value="scatter">Scatter Plot</option>
              </select>
            </div>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data Points
            </label>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Label (X)</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value (Y)</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {question.dataPoints.map((point, index) => (
                    <tr key={index}>
                      <td className="px-4 py-2">
                        <input
                          type="text"
                          value={point.x}
                          onChange={(e) => updateDataPoint(question.id, index, 'x', e.target.value)}
                          className="w-full p-1 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </td>
                      <td className="px-4 py-2">
                        <input
                          type="number"
                          value={point.y}
                          onChange={(e) => updateDataPoint(question.id, index, 'y', e.target.value)}
                          className="w-full p-1 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </td>
                      <td className="px-4 py-2">
                        <button
                          type="button"
                          onClick={() => removeDataPoint(question.id, index)}
                          className="text-red-600 hover:text-red-800"
                          disabled={question.dataPoints.length <= 2}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <button
              type="button"
              onClick={() => addDataPoint(question.id)}
              className="mt-2 text-sm text-blue-600 hover:text-blue-800 flex items-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Add Data Point
            </button>
          </div>
          
          <div>
            <label htmlFor={`answer-${question.id}`} className="block text-sm font-medium text-gray-700 mb-1">
              Expected Answer/Explanation (Optional)
            </label>
            <textarea
              id={`answer-${question.id}`}
              value={question.expectedAnswer}
              onChange={(e) => updateQuestion(question.id, 'expectedAnswer', e.target.value)}
              rows={2}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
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