'use client';

import React, { useState, useCallback } from 'react';
import { 
  Plus, 
  FileText, 
  Edit, 
  BarChart3, 
  Mic, 
  Upload,
  X,
  Paperclip,
  Volume2,
  Loader2,
  ChevronDown
} from 'lucide-react';

// Type definitions
interface ExamData {
  subject: string;
  grade: string;
  creationMethod: 'manual' | 'upload';
  duration: number;
  uploadedFile?: File | null;
}

interface Question {
  id: number;
  type: string;
  question: string;
  options: string[];
  correctAnswer: string;
  modelAnswer?: string;
  audioFile?: File | null;
  imageFile?: File | null;
}

const ExamCreator = () => {
  const [examData, setExamData] = useState<ExamData>({
    subject: 'Math',
    grade: 'Grade 9',
    creationMethod: 'manual',
    duration: 60,
    uploadedFile: null
  });
  
  // Initialize with 4 default question cards - all expanded
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: 1,
      type: 'MCQ',
      question: 'A factory produces 120 chairs in 6 days. If the factory increases its production by 20 chairs every day starting from the 7th day, how many chairs will the factory produce in 10 days?',
      options: ['', '', '', ''],
      correctAnswer: '',
      modelAnswer: '225'
    },
    {
      id: 2,
      type: 'Writing',
      question: 'Explain in words how you would find the perimeter of a rectangle with length 8 cm and width 5 cm',
      options: [],
      correctAnswer: '',
      modelAnswer: 'To find the perimeter of a rectangle, I add all the sides together. A rectangle has two lengths and two widths. So, I calculate 8 + 5 + 8 + 5 = 26. The perimeter is 26 cm'
    },
    {
      id: 3,
      type: 'Listening',
      question: '',
      options: [],
      correctAnswer: '',
      modelAnswer: ''
    },
    {
      id: 4,
      type: 'Graph',
      question: 'Explain in words how you would find the perimeter of a rectangle with length 8 cm and width 5 cm',
      options: [],
      correctAnswer: '',
      modelAnswer: ''
    }
  ]);
  
  const [loading, setLoading] = useState(false);

  const subjects = ['Math', 'Science', 'English', 'History', 'Geography'];
  const grades = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
  
  const questionTypes = [
    { id: 'MCQ', label: 'MCQ' },
    { id: 'Writing', label: 'Writing' },
    { id: 'Listening', label: 'Listening' },
    { id: 'Graph', label: 'Graph' }
  ];

  const handleExamDataChange = useCallback((field: keyof ExamData, value: string | number | File) => {
    setExamData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleQuestionChange = useCallback((questionId: number, field: string, value: string) => {
    setQuestions(prev => prev.map(q => 
      q.id === questionId 
        ? { 
            ...q, 
            [field]: value,
            ...(field === 'type' && value === 'MCQ' ? { options: ['', '', '', ''] } : {}),
            ...(field === 'type' && value !== 'MCQ' ? { options: [] } : {})
          }
        : q
    ));
  }, []);

  const addNewQuestion = useCallback(() => {
    const newQuestion: Question = {
      id: Date.now(),
      type: '',
      question: '',
      options: ['', '', '', ''],
      correctAnswer: '',
      modelAnswer: ''
    };
    setQuestions(prev => [...prev, newQuestion]);
  }, []);

  const removeQuestion = useCallback((questionId: number) => {
    if (questions.length > 4) {
      setQuestions(prev => prev.filter(q => q.id !== questionId));
    }
  }, [questions.length]);

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleExamDataChange('uploadedFile', file);
      // TODO: Implement file upload API call when endpoint is available
      console.log('File selected for upload:', file.name);
    }
  }, [handleExamDataChange]);

  const handleUploadExam = useCallback(async () => {
    setLoading(true);
    
    try {
      if (examData.creationMethod === 'upload' && examData.uploadedFile) {
        // TODO: Replace with actual file upload API call
        // const formData = new FormData();
        // formData.append('file', examData.uploadedFile);
        // const response = await fetch('/api/upload-exam', {
        //   method: 'POST',
        //   body: formData
        // });
        console.log('TODO: Upload file to server:', examData.uploadedFile.name);
      } else {
        // Manual exam creation
        const examPayload = {
          ...examData,
          questions: questions.filter(q => q.question.trim() || q.type),
        };
        // TODO: Replace with actual API call
        // const response = await fetch('/api/create-exam', {
        //   method: 'POST',
        //   body: JSON.stringify(examPayload)
        // });
        console.log('TODO: Save manual exam:', examPayload);
      }
      
      // Simulate upload
      setTimeout(() => {
        setLoading(false);
        alert('Exam uploaded successfully!');
      }, 2000);
    } catch (error) {
      console.error('Upload error:', error);
      setLoading(false);
    }
  }, [examData, questions]);

  // Audio Waveform Component
  const AudioWaveform = ({ color = "#5D1555" }) => (
    <div className="flex items-center space-x-1">
      <Volume2 size={40} style={{ color }} />
      <div className="flex items-center space-x-1">
        {Array.from({length: 18}).map((_, i) => (
          <div 
            key={i}
            className="w-2 rounded-full"
            style={{
              height: `${Math.random() * 30 + 10}px`,
              backgroundColor: i < 14 ? color : "#707070",
              marginLeft: '-2px'
            }}
          />
        ))}
      </div>
    </div>
  );

  const renderQuestionCard = (question: Question, index: number) => {
    const renderQuestionContent = () => {
      switch (question.type) {
        case 'MCQ':
        case 'Writing':
        case 'Graph':
          return (
            <div className="space-y-4">
              {/* Question Input */}
              <div className="flex flex-col space-y-4">
                <div className="w-full">
                  <label className="block text-xl font-semibold mb-4" style={{ color: '#F1566A' }}>
                    Question {index + 1}
                  </label>
                  <div className="w-full bg-white rounded-[20px] p-4" style={{ minHeight: question.type === 'MCQ' ? '92px' : '62px' }}>
                    <textarea
                      value={question.question}
                      onChange={(e) => handleQuestionChange(question.id, 'question', e.target.value)}
                      className="w-full border-none outline-none resize-none text-lg"
                      style={{ 
                        color: '#1A1A1A',
                        fontFamily: 'Poppins',
                        fontSize: '20px',
                        lineHeight: '30px'
                      }}
                      rows={question.type === 'MCQ' ? 2 : 1}
                      placeholder={question.type === 'MCQ' ? 
                        "A factory produces 120 chairs in 6 days. If the factory increases its production by 20 chairs every day starting from the 7th day, how many chairs will the factory produce in 10 days?" :
                        "Explain in words how you would find the perimeter of a rectangle with length 8 cm and width 5 cm"
                      }
                    />
                  </div>
                </div>

                {/* Model Answer */}
                <div className="w-full">
                  <label className="block text-xl font-semibold mb-4" style={{ color: '#F1566A' }}>
                    Model Answer
                  </label>
                  <div className="w-full bg-white rounded-[20px] p-4" style={{ minHeight: question.type === 'Writing' ? '92px' : question.type === 'Graph' ? '120px' : '62px' }}>
                    {question.type === 'Graph' ? (
                      <div className="flex items-center justify-center h-24">
                        <div className="w-32 h-20 bg-gray-200 rounded flex items-center justify-center">
                          <BarChart3 className="text-gray-400" size={32} />
                        </div>
                      </div>
                    ) : (
                      <textarea
                        value={question.modelAnswer || ''}
                        onChange={(e) => handleQuestionChange(question.id, 'modelAnswer', e.target.value)}
                        className="w-full border-none outline-none resize-none text-lg"
                        style={{ 
                          color: '#1A1A1A',
                          fontFamily: 'Poppins',
                          fontSize: '20px',
                          lineHeight: '30px'
                        }}
                        rows={question.type === 'Writing' ? 2 : 1}
                        placeholder={question.type === 'MCQ' ? '225' : 'To find the perimeter of a rectangle, I add all the sides together. A rectangle has two lengths and two widths. So, I calculate 8 + 5 + 8 + 5 = 26. The perimeter is 26 cm'}
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          );

        case 'Listening':
          return (
            <div className="space-y-4">
              {/* Question Audio */}
              <div className="w-full">
                <label className="block text-xl font-semibold mb-4" style={{ color: '#F1566A' }}>
                  Question {index + 1}
                </label>
                <div className="w-full bg-white rounded-[20px] p-4 h-18 flex items-center">
                  <AudioWaveform />
                </div>
              </div>

              {/* Model Answer Audio */}
              <div className="w-full">
                <label className="block text-xl font-semibold mb-4" style={{ color: '#F1566A' }}>
                  Model Answer
                </label>
                <div className="w-full bg-white rounded-[20px] p-4 h-18 flex items-center">
                  <AudioWaveform />
                </div>
              </div>
            </div>
          );

        default:
          return null;
      }
    };

    return (
      <div className="w-full bg-gray-100 rounded-[20px] p-6 relative" style={{ backgroundColor: '#F7F7F7' }}>
        {/* Remove button - only for additional questions */}
        {questions.length > 4 && question.id > 4 && (
          <button
            onClick={() => removeQuestion(question.id)}
            className="absolute top-4 right-4 w-6 h-6 flex items-center justify-center"
            style={{ color: '#1A1A1A' }}
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        )}

        {/* Question Type Dropdown */}
        <div className="mb-4">
          <label className="block text-xl font-semibold mb-4" style={{ color: '#F1566A' }}>
            Question Type
          </label>
          <div className="relative">
            <select
              value={question.type}
              onChange={(e) => handleQuestionChange(question.id, 'type', e.target.value)}
              className="w-full h-16 px-4 bg-white border border-white rounded-[20px] appearance-none text-lg"
              style={{ 
                color: '#555555',
                fontFamily: 'Poppins',
                fontSize: '18px'
              }}
            >
              {questionTypes.map(type => (
                <option key={type.id} value={type.id}>{type.label}</option>
              ))}
            </select>
            <ChevronDown 
              className="absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-none" 
              size={24}
              style={{ color: '#555555' }}
            />
          </div>
        </div>

        {/* Question Content */}
        {renderQuestionContent()}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="ltr">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Add New Exam</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Main Container */}
        <div className="w-full bg-white rounded-[40px] p-8 relative" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          {/* Top Section */}
          <div className="flex flex-col items-center space-y-10 mb-12">
            {/* Subject and Grade */}
            <div className="flex space-x-8 w-full max-w-4xl">
              <div className="flex-1">
                <label className="block text-xl font-medium mb-4" style={{ color: '#1A1A1A', fontFamily: 'Poppins' }}>
                  Subject
                </label>
                <div className="relative">
                  <select
                    value={examData.subject}
                    onChange={(e) => handleExamDataChange('subject', e.target.value)}
                    className="w-full h-16 px-6 border border-gray-300 rounded-[20px] appearance-none text-lg"
                    style={{ 
                      color: '#555555',
                      fontFamily: 'Poppins',
                      fontSize: '18px'
                    }}
                  >
                    {subjects.map(subject => (
                      <option key={subject} value={subject}>{subject}</option>
                    ))}
                  </select>
                  <ChevronDown 
                    className="absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-none" 
                    size={24}
                    style={{ color: '#555555' }}
                  />
                </div>
              </div>
              
              <div className="flex-1">
                <label className="block text-xl font-medium mb-4" style={{ color: '#1A1A1A', fontFamily: 'Poppins' }}>
                  Grade
                </label>
                <div className="relative">
                  <select
                    value={examData.grade}
                    onChange={(e) => handleExamDataChange('grade', e.target.value)}
                    className="w-full h-16 px-6 border border-gray-300 rounded-[20px] appearance-none text-lg"
                    style={{ 
                      color: '#555555',
                      fontFamily: 'Poppins',
                      fontSize: '18px'
                    }}
                  >
                    {grades.map(grade => (
                      <option key={grade} value={grade}>{grade}</option>
                    ))}
                  </select>
                  <ChevronDown 
                    className="absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-none" 
                    size={24}
                    style={{ color: '#555555' }}
                  />
                </div>
              </div>
            </div>

            {/* Upload/Manual Toggle */}
            <div className="flex items-center justify-center">
              <div className="flex bg-gray-100 rounded-full p-1" style={{ backgroundColor: '#F7F7F7', width: '312px', height: '56px' }}>
                <button
                  onClick={() => handleExamDataChange('creationMethod', 'upload')}
                  className={`flex items-center px-4 py-3 rounded-full transition-all ${
                    examData.creationMethod === 'upload'
                      ? 'bg-white shadow-sm'
                      : ''
                  }`}
                  style={{ width: '151px', height: '48px' }}
                >
                  <Paperclip className="mr-2" size={24} style={{ color: '#555555' }} />
                  <span style={{ color: '#555555', fontFamily: 'Poppins', fontSize: '16px' }}>Upload File</span>
                </button>
                
                <button
                  onClick={() => handleExamDataChange('creationMethod', 'manual')}
                  className={`flex items-center px-4 py-3 rounded-full transition-all ${
                    examData.creationMethod === 'manual'
                      ? 'text-white shadow-sm'
                      : ''
                  }`}
                  style={{ 
                    width: '137px', 
                    height: '48px',
                    backgroundColor: examData.creationMethod === 'manual' ? '#5D1555' : 'transparent'
                  }}
                >
                  <FileText className="mr-2" size={24} />
                  <span style={{ fontFamily: 'Poppins', fontSize: '16px' }}>Manually</span>
                </button>
              </div>
            </div>
          </div>

          {/* File Upload Section */}
          {examData.creationMethod === 'upload' && (
            <div className="mb-8">
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.xlsx,.xls"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-lg text-gray-600 mb-2">Click to upload exam file</p>
                  <p className="text-sm text-gray-500">Supports PDF, Word, Excel files</p>
                </label>
                
                {examData.uploadedFile && (
                  <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center justify-center space-x-2">
                      <Paperclip size={16} className="text-green-600" />
                      <span className="text-green-800 font-medium">{examData.uploadedFile.name}</span>
                      <button
                        onClick={() => handleExamDataChange('uploadedFile', null)}
                        className="text-red-600 hover:text-red-800 ml-2"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Manual Creation - Question Cards */}
          {examData.creationMethod === 'manual' && (
            <div className="space-y-8">
              {questions.map((question, index) => (
                <div key={question.id}>
                  {renderQuestionCard(question, index)}
                </div>
              ))}

              {/* Add Question Button */}
              <div className="flex justify-center">
                <button
                  onClick={addNewQuestion}
                  className="flex items-center px-6 py-3 border-2 rounded-[20px] transition-colors"
                  style={{ 
                    borderColor: '#5D1555',
                    color: '#5D1555',
                    width: '240px',
                    height: '56px'
                  }}
                >
                  <Plus className="mr-1" size={24} />
                  <span style={{ fontFamily: 'Poppins', fontSize: '20px', fontWeight: '500' }}>Add Question</span>
                </button>
              </div>
            </div>
          )}

          {/* Upload Exam Button */}
          <div className="flex justify-center mt-12">
            <button
              onClick={handleUploadExam}
              disabled={loading}
              className="px-8 py-4 text-white rounded-xl transition-colors flex items-center text-lg font-medium"
              style={{ backgroundColor: '#5D1555' }}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin mr-2" size={20} />
                  Uploading...
                </>
              ) : (
                'Upload Exam'
              )}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ExamCreator;