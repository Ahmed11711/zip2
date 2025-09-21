'use client';

import React, { 
  useState, 
  useCallback, 
  useMemo, 
  useEffect, 
  lazy, 
  Suspense 
} from 'react';
import { 
  Plus, 
  FileText, 
  Edit, 
  BarChart3, 
  Mic, 
  Save,
  AlertCircle,
  Clock,
  BookOpen,
  Target,
  Users,
  Volume2,
  Loader2,
  Upload,
  X
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';

// Type definitions
interface ExamData {
  title: string;
  subject: string;
  duration: number;
  difficulty: string;
  instructions: string;
  questionType: string;
  description: string;
  status: string;
}

interface Question {
  id: number;
  type: string;
  question: string;
  options: string[];
  correctAnswer: string;
  points: number;
  explanation: string;
  audioFile: File | null;
  imageFile: File | null;
  recordingDuration?: number;
  attempts?: number;
  order: number;
}

interface QuestionType {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  iconColor: string;
}

// Lazy load components for better performance
const QuestionEditor = lazy(() => import('@/components/QuestionEditor'));
const ExamPreview = lazy(() => import('@/components/ExamPreview'));

// Loading Skeleton Component
const LoadingSkeleton = ({ className = "h-4 bg-gray-200 rounded animate-pulse" }) => (
  <div className={className}></div>
);

// Performance optimized Data Entry Dashboard
const DataEntryClient = () => {
  const router = useRouter();
  
  // State management
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [examData, setExamData] = useState<ExamData>({
    title: '',
    subject: '',
    duration: 60,
    difficulty: '',
    instructions: '',
    questionType: '',
    description: '',
    status: 'draft'
  });
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<Partial<Question>>({
    type: '',
    question: '',
    options: ['', '', '', ''],
    correctAnswer: '',
    points: 1,
    explanation: '',
    audioFile: null,
    imageFile: null
  });

  // Memoized data to prevent unnecessary re-renders
  const questionTypes = useMemo(() => [
    {
      id: 'mcq',
      title: 'Multiple Choice',
      subtitle: 'اختيار من متعدد',
      description: 'أسئلة بخيارات متعددة مع إجابة واحدة صحيحة',
      icon: FileText,
      color: 'bg-blue-50 border-blue-200 hover:bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      id: 'written',
      title: 'Written',
      subtitle: 'أسئلة مقالية',
      description: 'أسئلة تتطلب إجابة نصية مفصلة من الطالب',
      icon: Edit,
      color: 'bg-green-50 border-green-200 hover:bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      id: 'graph',
      title: 'Graph-based',
      subtitle: 'أسئلة بيانية',
      description: 'أسئلة تعتمد على الرسوم البيانية والتحليل البصري',
      icon: BarChart3,
      color: 'bg-purple-50 border-purple-200 hover:bg-purple-100',
      iconColor: 'text-purple-600'
    },
    {
      id: 'recording',
      title: 'Recording',
      subtitle: 'تسجيل صوتي',
      description: 'أسئلة تتطلب إجابة صوتية مسجلة من الطالب',
      icon: Mic,
      color: 'bg-orange-50 border-orange-200 hover:bg-orange-100',
      iconColor: 'text-orange-600'
    }
  ], []);

  const subjects = useMemo(() => [
    'الرياضيات', 'الفيزياء', 'الكيمياء', 'الأحياء', 
    'اللغة العربية', 'اللغة الإنجليزية', 'التاريخ', 'الجغرافيا'
  ], []);

  const difficulties = useMemo(() => [
    { value: 'easy', label: 'سهل', color: 'text-green-600' },
    { value: 'medium', label: 'متوسط', color: 'text-yellow-600' },
    { value: 'hard', label: 'صعب', color: 'text-red-600' }
  ], []);

  // Performance optimized handlers
  const handleExamDataChange = useCallback((field: keyof ExamData, value: string | number) => {
    setExamData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleQuestionTypeSelect = useCallback((type: string) => {
    setCurrentQuestion(prev => ({ 
      ...prev, 
      type,
      options: type === 'mcq' ? ['', '', '', ''] : []
    }));
  }, []);

  const handleOptionChange = useCallback((index: number, value: string) => {
    setCurrentQuestion(prev => ({
      ...prev,
      options: prev.options?.map((opt, i) => i === index ? value : opt) || []
    }));
  }, []);

  const handleAddQuestion = useCallback(() => {
    if (!currentQuestion.question?.trim()) {
      toast.error('يرجى كتابة نص السؤال');
      return;
    }

    if (currentQuestion.type === 'mcq') {
      const filledOptions = currentQuestion.options?.filter(opt => opt.trim()) || [];
      if (filledOptions.length < 2) {
        toast.error('يجب إضافة خيارين على الأقل');
        return;
      }
      if (!currentQuestion.correctAnswer) {
        toast.error('يرجى تحديد الإجابة الصحيحة');
        return;
      }
    }

    const newQuestion: Question = { 
      id: Date.now(),
      type: currentQuestion.type || '',
      question: currentQuestion.question || '',
      options: currentQuestion.options || [],
      correctAnswer: currentQuestion.correctAnswer || '',
      points: currentQuestion.points || 1,
      explanation: currentQuestion.explanation || '',
      audioFile: currentQuestion.audioFile || null,
      imageFile: currentQuestion.imageFile || null,
      recordingDuration: currentQuestion.recordingDuration,
      attempts: currentQuestion.attempts,
      order: questions.length + 1 
    };

    setQuestions(prev => [...prev, newQuestion]);
    
    // Reset current question
    setCurrentQuestion({
      type: currentQuestion.type,
      question: '',
      options: currentQuestion.type === 'mcq' ? ['', '', '', ''] : [],
      correctAnswer: '',
      points: 1,
      explanation: '',
      audioFile: null,
      imageFile: null
    });

    toast.success('تم إضافة السؤال بنجاح');
  }, [currentQuestion, questions.length]);

  const handleDeleteQuestion = useCallback((questionId: number) => {
    setQuestions(prev => prev.filter(q => q.id !== questionId));
    toast.success('تم حذف السؤال بنجاح');
  }, []);

  const handleNextStep = useCallback(() => {
    // Validation logic
    if (currentStep === 1) {
      if (!examData.title.trim()) {
        toast.error('يرجى إدخال عنوان الامتحان');
        return;
      }
      if (!examData.subject) {
        toast.error('يرجى اختيار المادة');
        return;
      }
    }
    
    if (currentStep === 2) {
      if (!currentQuestion.type) {
        toast.error('يرجى اختيار نوع الأسئلة');
        return;
      }
    }

    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
    }
  }, [currentStep, examData, currentQuestion.type]);

  const handlePrevStep = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  }, [currentStep]);

  const handleSaveExam = useCallback(async () => {
    if (questions.length === 0) {
      toast.error('يجب إضافة سؤال واحد على الأقل');
      return;
    }

    setLoading(true);
    
    try {
      const examPayload = {
        ...examData,
        questions: questions,
        totalQuestions: questions.length,
        totalPoints: questions.reduce((sum, q) => sum + (q.points || 0), 0),
        createdAt: new Date().toISOString(),
        id: Date.now().toString()
      };

      // ==========================================
      // TODO: REPLACE WITH ACTUAL API CALL
      // ==========================================
      // API endpoint: POST /api/exams
      // Expected payload: examPayload
      // Expected response: { success: true, examId: string }
      
      console.log('📝 Exam Data to be saved:', examPayload);
      
      // Simulate API call for testing
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Store in localStorage for testing (remove when API is ready)
      const existingExams = JSON.parse(localStorage.getItem('saved_exams') || '[]');
      existingExams.push(examPayload);
      localStorage.setItem('saved_exams', JSON.stringify(existingExams));
      
      // Clear draft after successful save
      localStorage.removeItem('exam_draft');
      
      toast.success('تم حفظ الامتحان بنجاح (وضع الاختبار)');
      router.push('/dashboard/data-entry');
      
    } catch (error) {
      console.error('Error saving exam:', error);
      toast.error('حدث خطأ أثناء حفظ الامتحان');
    } finally {
      setLoading(false);
    }
  }, [examData, questions, router]);

  // Auto-save functionality
  useEffect(() => {
    const autoSave = setTimeout(() => {
      if (examData.title && questions.length > 0) {
        // Auto-save to localStorage for testing
        localStorage.setItem('exam_draft', JSON.stringify({ examData, questions }));
        console.log('💾 Auto-saved draft to localStorage');
      }
    }, 5000);

    return () => clearTimeout(autoSave);
  }, [examData, questions]);

  // Load draft on mount
  useEffect(() => {
    const draft = localStorage.getItem('exam_draft');
    if (draft) {
      try {
        const { examData: draftExam, questions: draftQuestions } = JSON.parse(draft);
        setExamData(draftExam);
        setQuestions(draftQuestions);
        toast.success('تم استعادة مسودة الامتحان');
      } catch (error) {
        console.error('Error loading draft:', error);
      }
    }
  }, []);

  // ==========================================
  // TEST DATA FUNCTIONS (Remove when API is ready)
  // ==========================================
  const loadTestData = useCallback(() => {
    const testExamData = {
      title: 'امتحان تجريبي في الرياضيات',
      subject: 'الرياضيات',
      duration: 60,
      difficulty: 'medium',
      instructions: 'يرجى قراءة الأسئلة بعناية والإجابة عليها في الوقت المحدد',
      questionType: 'mcq',
      description: 'امتحان شامل في أساسيات الرياضيات',
      status: 'draft'
    };

    const testQuestions = [
      {
        id: 1,
        type: 'mcq',
        question: 'ما هو ناتج 5 × 7؟',
        options: ['30', '35', '40', '45'],
        correctAnswer: '1',
        points: 5,
        explanation: '5 × 7 = 35',
        audioFile: null,
        imageFile: null,
        order: 1
      },
      {
        id: 2,
        type: 'written',
        question: 'اشرح مفهوم النسبة المئوية مع إعطاء مثال',
        options: [],
        correctAnswer: 'النسبة المئوية هي طريقة للتعبير عن جزء من المائة',
        points: 10,
        explanation: '',
        audioFile: null,
        imageFile: null,
        order: 2
      }
    ];

    setExamData(testExamData);
    setQuestions(testQuestions);
    toast.success('تم تحميل بيانات تجريبية');
  }, []);

  const clearAllData = useCallback(() => {
    setExamData({
      title: '',
      subject: '',
      duration: 60,
      difficulty: '',
      instructions: '',
      questionType: '',
      description: '',
      status: 'draft'
    });
    setQuestions([]);
    setCurrentQuestion({
      type: '',
      question: '',
      options: ['', '', '', ''],
      correctAnswer: '',
      points: 1,
      explanation: '',
      audioFile: null,
      imageFile: null
    });
    localStorage.removeItem('exam_draft');
    toast.success('تم مسح جميع البيانات');
  }, []);

  // Step 1: Exam Details Component
  const ExamDetailsStep = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <BookOpen className="ml-2 text-blue-600" size={20} />
          معلومات الامتحان الأساسية
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              عنوان الامتحان *
            </label>
            <input
              type="text"
              value={examData.title}
              onChange={(e) => handleExamDataChange('title', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="أدخل عنوان الامتحان..."
              maxLength={100}
            />
            <div className="text-xs text-gray-500 mt-1">
              {examData.title.length}/100 حرف
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              المادة *
            </label>
            <select
              value={examData.subject}
              onChange={(e) => handleExamDataChange('subject', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none bg-white"
            >
              <option value="">اختر المادة</option>
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
              <Clock className="ml-1" size={16} />
              مدة الامتحان (دقيقة)
            </label>
            <input
              type="number"
              min="15"
              max="240"
              step="5"
              value={examData.duration}
              onChange={(e) => handleExamDataChange('duration', parseInt(e.target.value))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
            <div className="text-xs text-gray-500 mt-1">
              بين 15-240 دقيقة
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
              <Target className="ml-1" size={16} />
              مستوى الصعوبة
            </label>
            <select
              value={examData.difficulty}
              onChange={(e) => handleExamDataChange('difficulty', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none bg-white"
            >
              <option value="">اختر مستوى الصعوبة</option>
              {difficulties.map(diff => (
                <option key={diff.value} value={diff.value}>{diff.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            وصف الامتحان
          </label>
          <textarea
            value={examData.description}
            onChange={(e) => handleExamDataChange('description', e.target.value)}
            rows={3}
            maxLength={500}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            placeholder="وصف مختصر للامتحان..."
          />
          <div className="text-xs text-gray-500 mt-1">
            {examData.description.length}/500 حرف
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            تعليمات الامتحان
          </label>
          <textarea
            value={examData.instructions}
            onChange={(e) => handleExamDataChange('instructions', e.target.value)}
            rows={4}
            maxLength={1000}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            placeholder="اكتب التعليمات التي ستظهر للطلاب قبل بدء الامتحان..."
          />
          <div className="text-xs text-gray-500 mt-1">
            {examData.instructions.length}/1000 حرف
          </div>
        </div>
      </div>
    </div>
  );

  // Step 2: Question Type Selection Component
  const QuestionTypeStep = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          اختر نوع الأسئلة
        </h3>
        <p className="text-gray-600 mb-6">
          حدد نوع الأسئلة التي تريد إضافتها لهذا الامتحان
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {questionTypes.map((type) => {
            const Icon = type.icon;
            return (
              <button
                key={type.id}
                onClick={() => handleQuestionTypeSelect(type.id)}
                className={`p-6 rounded-xl border-2 transition-all duration-200 text-right hover:shadow-md ${
                  currentQuestion.type === type.id
                    ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                    : `${type.color} border-2`
                }`}
                aria-pressed={currentQuestion.type === type.id}
                role="option"
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg bg-white ${type.iconColor} shadow-sm flex-shrink-0`}>
                    <Icon size={24} />
                  </div>
                  <div className="flex-1 text-right">
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {type.title}
                    </h4>
                    <h5 className="text-sm font-medium text-gray-600 mb-2">
                      {type.subtitle}
                    </h5>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {type.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {currentQuestion.type && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg animate-slide-up">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-blue-600 rounded-full ml-2"></div>
              <span className="text-sm font-medium text-blue-800">
                تم اختيار: {questionTypes.find(t => t.id === currentQuestion.type)?.subtitle}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Step 3: Add Questions Component
  const AddQuestionsStep = () => {
    const QuestionEditor = () => {
      switch (currentQuestion.type) {
        case 'mcq':
          return (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  نص السؤال *
                </label>
                <textarea
                  value={currentQuestion.question}
                  onChange={(e) => setCurrentQuestion(prev => ({ ...prev, question: e.target.value }))}
                  rows={3}
                  maxLength={500}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="اكتب السؤال هنا..."
                />
                <div className="text-xs text-gray-500 mt-1">
                  {currentQuestion.question?.length || 0}/500 حرف
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  خيارات الإجابة * (اختر الإجابة الصحيحة)
                </label>
                <div className="space-y-3">
                  {currentQuestion.options?.map((option, index) => (
                    <div key={index} className="flex items-center space-x-3 group">
                      <input
                        type="radio"
                        name="correct-answer"
                        checked={currentQuestion.correctAnswer === index.toString()}
                        onChange={() => setCurrentQuestion(prev => ({ ...prev, correctAnswer: index.toString() }))}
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
                      {option && (
                        <button
                          onClick={() => handleOptionChange(index, '')}
                          className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                          title="مسح الخيار"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  شرح الإجابة (اختياري)
                </label>
                <textarea
                  value={currentQuestion.explanation}
                  onChange={(e) => setCurrentQuestion(prev => ({ ...prev, explanation: e.target.value }))}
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
                  value={currentQuestion.question}
                  onChange={(e) => setCurrentQuestion(prev => ({ ...prev, question: e.target.value }))}
                  rows={4}
                  maxLength={800}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="اكتب السؤال المقالي هنا..."
                />
                <div className="text-xs text-gray-500 mt-1">
                  {currentQuestion.question?.length || 0}/800 حرف
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  نموذج إجابة أو نقاط أساسية (اختياري)
                </label>
                <textarea
                  value={currentQuestion.correctAnswer}
                  onChange={(e) => setCurrentQuestion(prev => ({ ...prev, correctAnswer: e.target.value }))}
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
                  value={currentQuestion.question}
                  onChange={(e) => setCurrentQuestion(prev => ({ ...prev, question: e.target.value }))}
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
                        setCurrentQuestion(prev => ({ ...prev, imageFile: file as File }));
                      }
                    }}
                  />
                  <label htmlFor="graph-upload" className="cursor-pointer">
                    <BarChart3 size={48} className="mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600 mb-2">اسحب وأفلت الصورة هنا، أو انقر للتصفح</p>
                    <p className="text-xs text-gray-500 mb-4">PNG, JPG, GIF حتى 10MB</p>
                    <div className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors inline-block">
                      <Upload size={16} className="inline ml-2" />
                      اختيار ملف
                    </div>
                  </label>
                </div>
                {currentQuestion.imageFile && (
                  <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-green-800">
                        تم رفع: {(currentQuestion.imageFile as File).name}
                      </span>
                      <button
                        onClick={() => setCurrentQuestion(prev => ({ ...prev, imageFile: null }))}
                        className="text-red-600 hover:text-red-800"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الإجابة المتوقعة أو التفسير
                </label>
                <textarea
                  value={currentQuestion.correctAnswer}
                  onChange={(e) => setCurrentQuestion(prev => ({ ...prev, correctAnswer: e.target.value }))}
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
                  value={currentQuestion.question}
                  onChange={(e) => setCurrentQuestion(prev => ({ ...prev, question: e.target.value }))}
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
                    value={(currentQuestion as any).recordingDuration || 60}
                    onChange={(e) => setCurrentQuestion(prev => ({ 
                      ...prev, 
                      recordingDuration: parseInt(e.target.value) 
                    }))}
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
                    value={(currentQuestion as any).attempts || 1}
                    onChange={(e) => setCurrentQuestion(prev => ({ 
                      ...prev, 
                      attempts: parseInt(e.target.value) 
                    }))}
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
                  <Volume2 className="text-orange-600 mt-0.5 ml-2 flex-shrink-0" size={16} />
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
                  value={currentQuestion.correctAnswer}
                  onChange={(e) => setCurrentQuestion(prev => ({ ...prev, correctAnswer: e.target.value }))}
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
              <AlertCircle size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">يرجى اختيار نوع السؤال أولاً</p>
            </div>
          );
      }
    };

    return (
      <div className="space-y-6 animate-fade-in">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              إضافة سؤال جديد
            </h3>
            <div className="flex items-center text-sm text-gray-500 bg-gray-50 px-3 py-2 rounded-lg">
              <Users className="ml-1" size={16} />
              {questions.length} سؤال مضاف
            </div>
          </div>

          <Suspense fallback={<LoadingSkeleton className="h-64" />}>
            <QuestionEditor />
          </Suspense>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    نقاط السؤال
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={currentQuestion.points}
                    onChange={(e) => setCurrentQuestion(prev => ({ 
                      ...prev, 
                      points: Math.max(1, Math.min(20, parseInt(e.target.value) || 1))
                    }))}
                    className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center"
                  />
                </div>
              </div>

              <button
                onClick={handleAddQuestion}
                disabled={!currentQuestion.question?.trim()}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                aria-label="إضافة السؤال للامتحان"
              >
                <Plus className="ml-2" size={16} />
                إضافة السؤال
              </button>
            </div>
          </div>
        </div>

        {/* Questions List */}
        {questions.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">
              الأسئلة المضافة ({questions.length})
            </h4>
            
            <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-4">
                  <span className="text-blue-800 font-medium">
                    إجمالي النقاط: {questions.reduce((sum, q) => sum + q.points, 0)}
                  </span>
                  <span className="text-blue-600">
                    متوسط النقاط: {(questions.reduce((sum, q) => sum + q.points, 0) / questions.length).toFixed(1)}
                  </span>
                </div>
                <span className="text-blue-600">
                  مدة متوقعة: {Math.ceil(questions.length * 2)} دقيقة
                </span>
              </div>
            </div>

            <div className="space-y-4 max-h-96 overflow-y-auto">
              {questions.map((question, index) => (
                <div key={question.id} className="p-4 bg-gray-50 rounded-lg border hover:shadow-sm transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium ml-2">
                          س{index + 1}
                        </span>
                        <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded border">
                          {questionTypes.find(t => t.id === question.type)?.subtitle}
                        </span>
                        <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded border mr-2">
                          {question.points} نقاط
                        </span>
                      </div>
                      
                      <p className="text-gray-800 font-medium mb-2 leading-relaxed">
                        {question.question.length > 100 
                          ? question.question.substring(0, 100) + '...' 
                          : question.question
                        }
                      </p>

                      {question.type === 'mcq' && question.options && (
                        <div className="text-xs text-gray-500">
                          الخيارات: {question.options.filter((opt: string) => opt.trim()).length} | 
                          الإجابة الصحيحة: الخيار {parseInt(question.correctAnswer) + 1}
                        </div>
                      )}

                      {question.imageFile && (
                        <div className="text-xs text-gray-500 mt-1">
                          📎 مرفق: {(question.imageFile as File).name}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button 
                        className="p-2 text-gray-600 hover:bg-white hover:text-blue-600 rounded-lg transition-colors"
                        title="تعديل السؤال"
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        onClick={() => handleDeleteQuestion(question.id)}
                        className="p-2 text-gray-600 hover:bg-white hover:text-red-600 rounded-lg transition-colors"
                        title="حذف السؤال"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Step Progress Indicator
  const StepIndicator = () => (
    <div className="mb-8">
      <div className="flex items-center justify-center">
        {[1, 2, 3].map((step) => (
          <React.Fragment key={step}>
            <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 font-semibold text-sm transition-all duration-300 ${
              currentStep >= step 
                ? 'bg-blue-600 border-blue-600 text-white shadow-lg' 
                : 'bg-white border-gray-300 text-gray-500'
            }`}>
              {step}
            </div>
            {step < 3 && (
              <div className={`w-24 h-1 mx-4 transition-all duration-300 ${
                currentStep > step ? 'bg-blue-600' : 'bg-gray-300'
              }`} />
            )}
          </React.Fragment>
        ))}
      </div>
      <div className="flex justify-between mt-4 text-sm font-medium">
        <span className={`transition-colors duration-300 ${
          currentStep >= 1 ? 'text-blue-600' : 'text-gray-500'
        }`}>
          معلومات الامتحان
        </span>
        <span className={`transition-colors duration-300 ${
          currentStep >= 2 ? 'text-blue-600' : 'text-gray-500'
        }`}>
          نوع الأسئلة  
        </span>
        <span className={`transition-colors duration-300 ${
          currentStep >= 3 ? 'text-blue-600' : 'text-gray-500'
        }`}>
          إضافة الأسئلة
        </span>
      </div>
    </div>
  );

  // Validation helpers
  const isStep1Valid = examData.title.trim() && examData.subject;
  const isStep2Valid = currentQuestion.type;
  const isStep3Valid = questions.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">إضافة امتحان جديد</h1>
              <p className="text-gray-600 mt-1">اتبع الخطوات لإنشاء امتحان تفاعلي</p>
            </div>
            
            {/* Auto-save indicator and test controls */}
            <div className="flex items-center space-x-3">
              <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                حفظ تلقائي
              </div>
              
              {/* ==========================================
                   TEST CONTROLS (Remove when API is ready)
                   ========================================== */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={loadTestData}
                  className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                  title="تحميل بيانات تجريبية"
                >
                  بيانات تجريبية
                </button>
                <button
                  onClick={clearAllData}
                  className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
                  title="مسح جميع البيانات"
                >
                  مسح الكل
                </button>
              </div>
              
              {loading && (
                <div className="flex items-center text-sm text-blue-600">
                  <Loader2 size={16} className="animate-spin ml-1" />
                  جاري الحفظ...
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <StepIndicator />

        {/* Step Content */}
        <div className="min-h-[600px]">
          {currentStep === 1 && <ExamDetailsStep />}
          {currentStep === 2 && <QuestionTypeStep />}
          {currentStep === 3 && <AddQuestionsStep />}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 bg-white rounded-xl p-6 shadow-sm">
          <button
            onClick={handlePrevStep}
            disabled={currentStep === 1}
            className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            السابق
          </button>

          <div className="flex items-center space-x-3">
            {/* Save as Draft button */}
            {currentStep === 3 && (
              <button 
                onClick={() => {
                  localStorage.setItem('exam_draft', JSON.stringify({ examData, questions }));
                  toast.success('تم حفظ المسودة');
                }}
                className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              >
                حفظ كمسودة
              </button>
            )}
            
            {currentStep === 3 ? (
              <button 
                onClick={handleSaveExam}
                disabled={!isStep3Valid || loading}
                className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin ml-2" size={16} />
                    جاري الحفظ...
                  </>
                ) : (
                  <>
                    <Save className="ml-2" size={16} />
                    حفظ الامتحان
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={handleNextStep}
                disabled={
                  (currentStep === 1 && !isStep1Valid) ||
                  (currentStep === 2 && !isStep2Valid)
                }
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                التالي
              </button>
            )}
          </div>
        </div>

        {/* Progress Summary */}
        {currentStep === 3 && questions.length > 0 && (
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h4 className="font-semibold text-blue-900 mb-3">ملخص الامتحان</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{questions.length}</div>
                <div className="text-blue-800">أسئلة</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {questions.reduce((sum, q) => sum + (q.points || 0), 0)}
                </div>
                <div className="text-blue-800">نقطة</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{examData.duration}</div>
                <div className="text-blue-800">دقيقة</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {examData.difficulty ? difficulties.find(d => d.value === examData.difficulty)?.label : '-'}
                </div>
                <div className="text-blue-800">الصعوبة</div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default DataEntryClient;
