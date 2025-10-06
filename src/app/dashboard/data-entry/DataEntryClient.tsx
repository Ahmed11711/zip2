'use client';

import React, { useState, useCallback } from 'react';
import { useLookups } from '@/hooks/useLookups';
import { fetchTopics } from '@/services/lookups';
import Swal from 'sweetalert2';
import {
  Plus,
  FileText,
  Mic,
  Upload,
  X,
  Paperclip,
  Volume2,
  Loader2,
  ChevronDown
} from 'lucide-react';
// import { useUploadFile } from '@/hooks/useUploads'; // unused
import { useCreateExam } from '@/hooks/useExams';
import type { ExamCreate } from '@/services/exams';
import { ExamsResponse } from '@/services/examsList';
import RubricSteps from '@/components/RubricSteps';
import CustomDataDialog from '@/components/CustomDataDialog';

// Type definitions
interface ExamData {
  subject: string;
  grade: string;
  creationMethod: 'manual' | 'upload';
  duration: number;
  uploadedFile?: File | null;
}

interface RubricStep {
  id: number;
  label: string;
  description: string;
  rule: {
    type: string;
    value: string;
  };
  points: number;
}

interface Question {
  id: number;
  type: string;
  question: string;
  options: string[];
  correctAnswer: string;
  modelAnswer?: string;
  questionAudio?: Blob | null;
  modelAnswerAudio?: Blob | null;
  imageFile?: File | null;
  rubricSteps: RubricStep[];
}

const ExamCreator = () => {
  const [examData, setExamData] = useState<ExamData>({
    subject: '1',
    grade: '1',
    creationMethod: 'manual',
    duration: 60,
    uploadedFile: null
  });
  // Dynamic lookups
  const { subjects: subjectsLookup, grades: gradesLookup } = useLookups();
  const subjectOptions = subjectsLookup.map(s => ({ id: s.id, label: s.name || s.title || `Subject ${s.id}` }));
  const gradeOptions = gradesLookup.map(g => ({ id: g.id, label: g.name }));
  // const questionOptions = questionsLookup; // {id,label} - unused

  const [topics, setTopics] = useState<string[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<string>('');

  // Initialize with 4 default question cards 
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: 1,
      type: 'MCQ',
      question: 'A factory produces 120 chairs in 6 days. If the factory increases its production by 20 chairs every day starting from the 7th day, how many chairs will the factory produce in 10 days?',
      options: ['', '', '', ''],
      correctAnswer: '',
      modelAnswer: '225',
      questionAudio: null,
      modelAnswerAudio: null,
      rubricSteps: []
    },
    {
      id: 2,
      type: 'Writing',
      question: 'Explain in words how you would find the perimeter of a rectangle with length 8 cm and width 5 cm',
      options: [],
      correctAnswer: '',
      modelAnswer: 'To find the perimeter of a rectangle, I add all the sides together. A rectangle has two lengths and two widths. So, I calculate 8 + 5 + 8 + 5 = 26. The perimeter is 26 cm',
      questionAudio: null,
      modelAnswerAudio: null,
      rubricSteps: [
        { 
          id: 1, 
          label: 'Step 1: Identify Dimensions', 
          description: 'Student correctly identifies the length (8 cm) and width (5 cm) of the rectangle.',
          rule: { type: 'check', value: 'length, width' },
          points: 2
        },
        { 
          id: 2, 
          label: 'Step 2: Apply Formula', 
          description: 'Student uses the correct perimeter formula: P = 2(l + w) or P = l + w + l + w.',
          rule: { type: 'formula', value: 'P = 2(l + w)' },
          points: 3
        },
        { 
          id: 3, 
          label: 'Step 3: Calculate', 
          description: 'Student performs the calculation correctly: 8 + 5 + 8 + 5 = 26 cm.',
          rule: { type: 'exact_match', value: '26' },
          points: 5
        }
      ]
    },
    {
      id: 3,
      type: 'Listening',
      question: '',
      options: [],
      correctAnswer: '',
      modelAnswer: '',
      questionAudio: null,
      modelAnswerAudio: null,
      rubricSteps: []
    },
    {
      id: 4,
      type: 'Graph',
      question: 'Explain in words how you would find the perimeter of a rectangle with length 8 cm and width 5 cm',
      options: [],
      correctAnswer: '',
      modelAnswer: '',
      questionAudio: null,
      modelAnswerAudio: null,
      rubricSteps: []
    }
  ]);

  const [loading, setLoading] = useState(false);

  const [examsData] = useState<ExamsResponse | null>(null);
  const [examsLoading] = useState(false);

  // Custom data dialog states
  const [customDialog, setCustomDialog] = useState<{
    isOpen: boolean;
    type: 'subject' | 'grade' | 'topic';
  }>({ isOpen: false, type: 'subject' });
  const { mutate: createExam } = useCreateExam();

  // Removed fetching logic (centralized on list pages)

  // Handle custom data creation
  const handleCustomDataSuccess = useCallback(() => {
    // Refresh the lookups to include the new data
    window.location.reload(); // Simple refresh for now
  }, []);

  // No longer fetching exams in creator
  // const { mutate: createQuestion } = useCreateQuestion(); // unused
  // const { mutate: createAnswer } = useCreateAnswer(); // unused
  const [recording, setRecording] = useState<{
    questionId: number | null;
    type: 'question' | 'modelAnswer' | null;
    mediaRecorder: MediaRecorder | null;
  }>({
    questionId: null,
    type: null,
    mediaRecorder: null
  });

  // Track permission states
  const [permissionStates, setPermissionStates] = useState<{
    [key: string]: 'granted' | 'denied' | 'prompt' | 'unknown';
  }>({});

  React.useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        const sid = Number(String(examData.subject).replace(/\D/g, '')) || undefined;
        if (!sid) { setTopics([]); setSelectedTopic(''); return; }
        const tps = await fetchTopics(sid);
        const list = tps.map(t => t.name);
        setTopics(list);
        setSelectedTopic(list[0] || '');
      } catch {}
    };
    load();
    return () => controller.abort();
  }, [examData.subject]);

  const questionTypes = [
    { id: 'MCQ', label: 'MCQ' },
    { id: 'Writing', label: 'Writing' },
    { id: 'Listening', label: 'Listening' },
    { id: 'Graph', label: 'Graph' },
    { id: 'Image', label: 'Image' }
  ];

  const handleExamDataChange = useCallback((field: keyof ExamData, value: string | number | File | null) => {
    setExamData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleQuestionChange = useCallback((questionId: number, field: string, value: string | string[] | RubricStep[] | File | null) => {
    setQuestions(prev => prev.map(q =>
      q.id === questionId
        ? {
          ...q,
          [field]: value,
          ...(field === 'type' && value === 'MCQ' ? { options: ['', '', '', ''], rubricSteps: [] } : {}),
          ...(field === 'type' && value !== 'MCQ' ? { options: [] } : {}),
          ...(field === 'type' && value === 'Listening' ? {
            question: '',
            modelAnswer: '',
            questionAudio: null,
            modelAnswerAudio: null,
            rubricSteps: [
              {
                id: 1,
                label: 'Audio quality',
                description: 'Contains required audio prompt or answer',
                rule: { type: 'contains', value: 'audio' },
                points: 10
              }
            ]
          } : {})
          ,
          ...(field === 'type' && value === 'Graph' ? {
            rubricSteps: [
              {
                id: 1,
                label: 'Image provided',
                description: 'Graph/image uploaded for the question',
                rule: { type: 'check', value: 'image' },
                points: 10
              }
            ]
          } : {}),
          ...(field === 'type' && value === 'Image' ? {
            imageFile: null,
            rubricSteps: [
              {
                id: 1,
                label: 'Image provided',
                description: 'Image uploaded for the question',
                rule: { type: 'check', value: 'image' },
                points: 10
              }
            ]
          } : {})
        }
        : q
    ));
  }, []);

  const addNewQuestion = useCallback(() => {
    const newQuestion: Question = {
      id: Date.now(),
      type: 'MCQ',
      question: '',
      options: ['', '', '', ''],
      correctAnswer: '',
      modelAnswer: '',
      questionAudio: null,
      modelAnswerAudio: null,
      rubricSteps: []
    };
    setQuestions(prev => [...prev, newQuestion]);
  }, []);

  const removeQuestion = useCallback((questionId: number) => {
    if (questions.length > 4) {
      setQuestions(prev => prev.filter(q => q.id !== questionId));
    }
  }, [questions.length]);

  // Voice Recording 
  const startRecording = useCallback(async (questionId: number, type: 'question' | 'modelAnswer') => {
    const permissionKey = `${questionId}-${type}`;

    try {
      // Check if we have permission
      if (navigator.permissions) {
        const permission = await navigator.permissions.query({ name: 'microphone' as PermissionName });
        setPermissionStates(prev => ({ ...prev, [permissionKey]: permission.state }));
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      const audioChunks: BlobPart[] = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunks.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
        setQuestions(prev => prev.map(q =>
          q.id === questionId
            ? {
              ...q,
              [type === 'question' ? 'questionAudio' : 'modelAnswerAudio']: audioBlob
            }
            : q
        ));
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setRecording({
        questionId,
        type,
        mediaRecorder
      });

      // Update permission state to granted
      setPermissionStates(prev => ({ ...prev, [permissionKey]: 'granted' }));

    } catch (error) {
      console.error('Error accessing microphone:', error);

      // Update permission state to denied
      setPermissionStates(prev => ({ ...prev, [permissionKey]: 'denied' }));

      // Show user-friendly error message using sweetalert2
      if (error instanceof Error) {
        const errName = (error as { name?: string }).name;
        if (errName === 'NotAllowedError') {
          await Swal.fire({ icon: 'error', title: 'Microphone access denied', text: 'Please allow microphone permissions and try again.' });
        } else if (errName === 'NotFoundError') {
          await Swal.fire({ icon: 'error', title: 'No microphone found', text: 'Please connect a microphone and try again.' });
        } else {
          await Swal.fire({ icon: 'error', title: 'Microphone error', text: 'Could not access microphone. Check browser permissions.' });
        }
      }
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (recording.mediaRecorder) {
      recording.mediaRecorder.stop();
      setRecording({
        questionId: null,
        type: null,
        mediaRecorder: null
      });
    }
  }, [recording]);

  const playAudio = useCallback((audioBlob: Blob) => {
    const audioUrl = URL.createObjectURL(audioBlob);
    const audio = new Audio(audioUrl);
    audio.play();
  }, []);

  const deleteAudio = useCallback((questionId: number, type: 'question' | 'modelAnswer') => {
    setQuestions(prev => prev.map(q =>
      q.id === questionId
        ? {
          ...q,
          [type === 'question' ? 'questionAudio' : 'modelAnswerAudio']: null
        }
        : q
    ));
  }, []);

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
      // Basic validation
      if (!examData.subject || !examData.grade) {
        setLoading(false);
        await Swal.fire({ icon: 'warning', title: 'Missing info', text: 'Please select Subject and Grade.' });
        return;
      }

      // Validate questions
      for (const q of questions) {
        if (q.type !== 'Listening' && !q.question.trim()) {
          setLoading(false);
          await Swal.fire({ icon: 'warning', title: 'Question missing', text: 'All non-listening questions require text.' });
          return;
        }

        if (q.type === 'Listening') {
          if (!q.questionAudio && !q.modelAnswerAudio) {
            setLoading(false);
            await Swal.fire({ icon: 'warning', title: 'Audio missing', text: 'Listening questions require either question audio or model answer audio.' });
            return;
          }
          
          // Validate audio format
          const validateAudioFormat = (audioBlob: Blob | null) => {
            if (!audioBlob) return true;
            const allowedTypes = ['audio/mpeg', 'audio/wav', 'audio/mp4', 'audio/m4a'];
            return allowedTypes.includes(audioBlob.type) || 
                   audioBlob.type.startsWith('audio/') && 
                   (audioBlob.type.includes('mp3') || audioBlob.type.includes('wav') || audioBlob.type.includes('m4a'));
          };

          if (q.questionAudio && !validateAudioFormat(q.questionAudio)) {
            setLoading(false);
            await Swal.fire({ icon: 'warning', title: 'Invalid audio format', text: 'Audio files must be in MP3, WAV, or M4A format.' });
            return;
          }

          if (q.modelAnswerAudio && !validateAudioFormat(q.modelAnswerAudio)) {
            setLoading(false);
            await Swal.fire({ icon: 'warning', title: 'Invalid audio format', text: 'Audio files must be in MP3, WAV, or M4A format.' });
            return;
          }
        }

        if (q.type === 'MCQ') {
          const opts = q.options || [];
          const hasTwo = opts.filter((o) => (o || '').trim().length > 0).length >= 2;
          const hasCorrect = (q.correctAnswer || '').trim().length > 0;
          if (!hasTwo || !hasCorrect) {
            setLoading(false);
            await Swal.fire({ icon: 'warning', title: 'MCQ validation', text: 'MCQ needs at least 2 options and a correct answer.' });
            return;
          }
        }

        if (q.type === 'Graph' && !q.imageFile) {
          setLoading(false);
          await Swal.fire({ icon: 'warning', title: 'Image missing', text: 'Graph questions require an image file.' });
          return;
        }
      }

      if (examData.creationMethod === 'upload') {
        if (!examData.uploadedFile) {
          setLoading(false);
          await Swal.fire({ icon: 'info', title: 'No file selected', text: 'Please choose a file to upload.' });
          return;
        }
      } else {
        const hasAtLeastOneQuestion = questions.some(q => (
          (q.type === 'Listening' && (q.questionAudio || q.modelAnswerAudio)) ||
          (q.type !== 'Listening' && q.question.trim().length > 0)
        ));
        if (!hasAtLeastOneQuestion) {
          setLoading(false);
          await Swal.fire({ icon: 'warning', title: 'Add questions', text: 'Please add at least one question before uploading.' });
          return;
        }
      }

      // Create questions array with new_question structure
      const derivedQuestions = questions
        .filter(q => (q.type === 'Listening' && (q.questionAudio || q.modelAnswerAudio)) || (q.type !== 'Listening' && q.question.trim().length > 0))
        .map((q, idx) => ({
          new_question: {
            qtype: q.type === 'MCQ' ? 'mcq' : q.type === 'Writing' ? 'free_text' : q.type === 'Listening' ? 'audio' : 'free_text',
            // Provide fallback text for non-text question types (e.g., audio) to pass backend validation
            text: (q.question && q.question.trim().length > 0)
              ? q.question
              : (q.type === 'Listening' ? 'Audio question' : (q.type === 'Graph' ? 'Graph question' : 'Question')),
            order: idx + 1,
            max_score: '10.00',
            max_canvas_width: 800,
            max_canvas_height: 600,
            options: q.type === 'MCQ' ? (q.options || []).map((opt, optIdx) => ({
              text: opt || `Option ${optIdx + 1}`,
              value: `option_${optIdx + 1}`,
              is_correct: String(optIdx) === q.correctAnswer,
              explanation: '',
              order: optIdx
            })) : [],
            solution: {
              rubric: q.rubricSteps && q.rubricSteps.length > 0 
                ? { steps: q.rubricSteps }
                : { 
                    steps: [
                      {
                        id: 1,
                        label: 'Step 1',
                        description: q.modelAnswer || 'No rubric provided',
                        rule: {
                          type: 'exact_match',
                          value: q.modelAnswer || 'No answer provided'
                        },
                        points: 10
                      }
                    ]
                  },
              givens: '',
              is_published: true
            }
          },
          order: idx + 1,
          points: '10.00',
          section: q.type
        }));
      
      if (derivedQuestions.length === 0) {
        setLoading(false);
        await Swal.fire({ icon: 'warning', title: 'Questions missing', text: 'Please add question content before creating the exam.' });
        return;
      }
      for (const q of questions) {
        if (q.type !== 'Listening' && !q.question.trim()) {
          setLoading(false);
          await Swal.fire({ icon: 'warning', title: 'Question missing', text: 'All non-listening questions require text.' });
          return;
        }
        if (q.type === 'MCQ') {
          const opts = q.options || [];
          const hasTwo = opts.filter((o) => (o || '').trim().length > 0).length >= 2;
          const hasCorrect = (q.correctAnswer || '').trim().length > 0;
          if (!hasTwo || !hasCorrect) {
            setLoading(false);
            await Swal.fire({ icon: 'warning', title: 'MCQ validation', text: 'MCQ needs at least 2 options and a correct answer.' });
            return;
          }
        }
      }

      const payload = {
        subject: Number(String(examData.subject).replace(/\D/g, '')) || 0,
        grade: Number(String(examData.grade).replace(/\D/g, '')) || 0,
        title: `${subjectOptions.find(s => String(s.id) === String(examData.subject))?.label || 'Exam'}`,
        paper_label: examData.creationMethod === 'upload' ? 'Uploaded' : 'Manual',
        year: new Date().getFullYear(),
        month: new Date().toLocaleString('en-US', { month: 'long' }),
        is_active: true,
        meta: JSON.stringify({
          subject: examData.subject,
          grade: examData.grade,
          creationMethod: examData.creationMethod,
          duration: examData.duration,
          topic: selectedTopic
        }),
        questions: derivedQuestions
      };

      await createExam(payload as unknown as ExamCreate);
      setLoading(false);
      await Swal.fire({ icon: 'success', title: 'Exam created', timer: 1800, showConfirmButton: false });
      return;
    } catch (error) {
      console.error('Upload error:', error);
      setLoading(false);
      const err = error as { message?: string; details?: unknown; status?: number };
      const details = err?.details ? `\nDetails: ${(() => { try { return JSON.stringify(err.details); } catch { return String(err.details); } })()}` : '';
      await Swal.fire({ icon: 'error', title: 'Create exam failed', text: `${err?.message || 'Please try again.'}${details}` });
    }
  }, [createExam, examData, questions, selectedTopic, subjectOptions]);

  const VoiceRecorder = ({ questionId, type, audioBlob }: {
    questionId: number;
    type: 'question' | 'modelAnswer';
    audioBlob: Blob | null;
  }) => {
    const isRecording = recording.questionId === questionId && recording.type === type;
    const permissionKey = `${questionId}-${type}`;
    const permissionState = permissionStates[permissionKey];

    return (
      <div className="flex items-center space-x-3 p-2">
        {audioBlob ? (
          <div className="flex items-center space-x-2">
            <button
              onClick={() => playAudio(audioBlob)}
              className="flex items-center justify-center w-10 h-10 rounded-full transition-colors"
              style={{ backgroundColor: '#5D1555' }}
            >
              <Volume2 size={16} className="text-white" />
            </button>
            <div className="flex items-center space-x-1">
              {Array.from({ length: 15 }).map((_, i) => (
                <div
                  key={i}
                  className="w-1 rounded-full"
                  style={{
                    height: `${Math.random() * 20 + 8}px`,
                    backgroundColor: '#5D1555',
                  }}
                />
              ))}
            </div>
            <button
              onClick={() => deleteAudio(questionId, type)}
              className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-red-100 transition-colors"
            >
              <X size={14} className="text-red-500" />
            </button>
          </div>
        ) : isRecording ? (
          // Currently recording 
          <div className="flex items-center space-x-2">
            <button
              onClick={stopRecording}
              className="flex items-center justify-center w-10 h-10 rounded-full animate-pulse"
              style={{ backgroundColor: '#dc2626' }}
            >
              <div className="w-3 h-3 bg-white rounded-sm" />
            </button>
            <span className="text-red-600 font-medium animate-pulse">Recording...</span>
            <div className="flex items-center space-x-1">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="w-1 rounded-full bg-red-500 animate-pulse"
                  style={{
                    height: `${Math.random() * 15 + 5}px`,
                    animationDelay: `${i * 100}ms`
                  }}
                />
              ))}
            </div>
          </div>
        ) : (
          // No audio
          <div className="flex items-center space-x-2">
            <button
              onClick={() => startRecording(questionId, type)}
              className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-dashed border-gray-400 hover:border-purple-500 hover:bg-purple-50 transition-colors"
            >
              <Mic size={16} className="text-gray-500 hover:text-purple-600" />
            </button>
            <span className="text-gray-500 text-sm">
              {permissionState === 'denied' ? 'Click to try recording again' : 'Click to record'}
            </span>
          </div>
        )}
      </div>
    );
  };

  const renderQuestionCard = (question: Question, index: number) => {
    const renderQuestionContent = () => {
      return (
        <div className="space-y-6">
          {/* Question Section */}
          <div className="w-full">
            <label className="block text-xl font-semibold mb-4" style={{ color: '#F1566A' }}>
              Question {index + 1}
            </label>

            {/* Text Input for Question - Hide for Listening questions */}
            {question.type !== 'Listening' && (
              <div className="w-full bg-white rounded-[20px] p-4 mb-3" style={{ minHeight: '62px' }}>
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
                  rows={2}
                  placeholder="Enter your question here..."
                />
              </div>
            )}

            {/* Voice Recorder for Question - Only for Listening questions */}
            {question.type === 'Listening' && (
              <div className="bg-white rounded-[20px] p-2">
                <VoiceRecorder
                  questionId={question.id}
                  type="question"
                  audioBlob={question.questionAudio || null}
                />
              </div>
            )}
          </div>

          {/* Model Answer Section */}
          <div className="w-full">
            <label className="block text-xl font-semibold mb-4" style={{ color: '#F1566A' }}>
              Model Answer
            </label>

            {/* Special handling for different question types */}
            {question.type === 'Graph' || question.type === 'Image' ? (
              <div className="w-full bg-white rounded-[20px] p-4 mb-3" style={{ minHeight: '120px' }}>
                <div className="flex flex-col items-start gap-3">
                  <div className="text-sm text-gray-700">Upload {question.type === 'Graph' ? 'reference/answer image' : 'question image'}</div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null;
                      if (file) {
                        // Convert image to base64 string
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          const base64String = reader.result as string;
                          setQuestions(prev => prev.map(q => 
                            q.id === question.id ? { 
                              ...q, 
                              imageFile: file,
                              imageString: base64String // Store image as string
                            } : q
                          ));
                        };
                        reader.readAsDataURL(file);
                      } else {
                        setQuestions(prev => prev.map(q => q.id === question.id ? { ...q, imageFile: null, imageString: undefined } : q));
                      }
                    }}
                  />
                  {question.imageFile && (
                    <div className="text-sm text-green-700">Selected: {question.imageFile.name}</div>
                  )}
                  {question.imageFile && (
                    <div className="mt-2">
                      <img
                        src={URL.createObjectURL(question.imageFile)}
                        alt="Image preview"
                        className="max-h-40 border rounded-md"
                      />
                    </div>
                  )}
                </div>
              </div>
            ) : question.type === 'Listening' ? (
              // For listening questions, only show audio recorder, no text input
              <div className="bg-white rounded-[20px] p-2">
                <VoiceRecorder
                  questionId={question.id}
                  type="modelAnswer"
                  audioBlob={question.modelAnswerAudio || null}
                />
              </div>
            ) : (
              // Text input for MCQ, Writing
              <div className="w-full bg-white rounded-[20px] p-4 mb-3" style={{ minHeight: question.type === 'Writing' ? '92px' : '62px' }}>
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
                  placeholder={question.type === 'MCQ' ? '225' : 'Enter the model answer...'}
                />
              </div>
            )}
          </div>

          {/* Rubric Steps Section - Only show for non-MCQ questions */}
          {question.type !== 'MCQ' && (
            <div className="w-full">
              <RubricSteps
                steps={question.rubricSteps}
                onChange={(steps) => handleQuestionChange(question.id, 'rubricSteps', steps)}
                disabled={loading}
                questionType={question.type}
                onRecordClick={(questionId) => startRecording(questionId, 'modelAnswer')}
                questionId={question.id}
              />
            </div>
          )}

          {/* MCQ Options Section */}
          {question.type === 'MCQ' && (
            <div className="w-full bg-white rounded-[20px] p-6">
              <div className="flex items-center justify-between mb-6">
                <label className="block text-xl font-semibold" style={{ color: '#F1566A' }}>Options</label>
                <button
                  type="button"
                  onClick={() => {
                    const next = [...(question.options || []), ''];
                    handleQuestionChange(question.id, 'options', next);
                  }}
                  className="flex items-center px-4 py-2.5 rounded-xl transition-all duration-200 hover:shadow-md"
                  style={{ 
                    backgroundColor: '#5D1555',
                    color: 'white'
                  }}
                >
                  <Plus size={18} className="mr-2" />
                  Add Option
                </button>
              </div>
              <div className="space-y-4">
                {(question.options || []).map((opt, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name={`correct-${question.id}`}
                        checked={question.correctAnswer === String(i)}
                        onChange={() => handleQuestionChange(question.id, 'correctAnswer', String(i))}
                        className="w-5 h-5"
                        style={{ accentColor: '#5D1555' }}
                      />
                    </div>
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => {
                        const next = [...(question.options || [])];
                        next[i] = e.target.value;
                        handleQuestionChange(question.id, 'options', next);
                      }}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      placeholder={`Option ${i + 1}`}
                      style={{
                        fontSize: '16px',
                        fontFamily: 'Poppins'
                      }}
                    />
                    {(question.options || []).length > 2 && (
                      <button
                        type="button"
                        onClick={() => {
                          const next = (question.options || []).filter((_, idx) => idx !== i);
                          handleQuestionChange(question.id, 'options', next);
                          if (question.correctAnswer === String(i)) {
                            handleQuestionChange(question.id, 'correctAnswer', '');
                          }
                        }}
                        className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-red-50 transition-colors"
                        style={{ color: '#dc2626' }}
                      >
                        <X size={18} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      );
    };

    return (
      <div className="w-full bg-gray-100 rounded-[20px] p-6 relative" style={{ backgroundColor: '#F7F7F7' }}>
        {/* Remove button  */}
        {questions.length > 4 && question.id > 4 && (
          <button
            onClick={() => removeQuestion(question.id)}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 transition-colors"
            style={{ color: '#dc2626' }}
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
              className="w-full h-16 px-4 bg-white border border-white rounded-[20px] appearance-none text-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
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
      <div className="max-w-6xl mx-auto px-6 pt-6">
        <button
          onClick={() => window.history.back()}
          className="text-sm text-gray-600 hover:text-gray-900"
          aria-label="Go back"
        >
          ← Back
        </button>
      </div>
      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Main Container */}
        <div className="w-full bg-white rounded-[40px] p-8 relative" style={{ maxWidth: '1200px', margin: '0 auto' }}>

          {/* Top Section */}
          <div className="flex flex-col items-center space-y-10 mb-12">
            {/* Subject, Topic, Grade */}
            <div className="flex space-x-8 w-full max-w-4xl">
              <div className="flex-1">
                <label className="block text-xl font-medium mb-4" style={{ color: '#1A1A1A', fontFamily: 'Poppins' }}>
                  Subject
                </label>
                <div className="relative">
                  <select
                    value={examData.subject}
                    onChange={(e) => handleExamDataChange('subject', e.target.value)}
                    className="w-full h-16 px-6 border border-gray-300 rounded-[20px] appearance-none text-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    style={{
                      color: '#555555',
                      fontFamily: 'Poppins',
                      fontSize: '18px'
                    }}
                  >
                    {subjectOptions.length > 0 ? (
                      subjectOptions.map(opt => (
                        <option key={opt.id} value={String(opt.id)}>{opt.label}</option>
                      ))
                    ) : (
                      <option value={examData.subject}>Loading…</option>
                    )}
                  </select>
                  <ChevronDown
                    className="absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-none"
                    size={24}
                    style={{ color: '#555555' }}
                  />
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <button
                    type="button"
                    onClick={() => setCustomDialog({ isOpen: true, type: 'subject' })}
                    className="flex items-center px-4 py-2 rounded-lg transition-all duration-200 hover:shadow-md"
                    style={{ 
                      width: '133px',
                      height: '35px',
                      backgroundColor: '#5D1555',
                      color: 'white',
                      fontSize: '14px',
                    }}
                  >
                    <Plus size={16} className="mr-2" />
                    Add Subject
                  </button>
                </div>
              </div>

              <div className="flex-1">
                <label className="block text-xl font-medium mb-4" style={{ color: '#1A1A1A', fontFamily: 'Poppins' }}>
                  Topic
                </label>
                <div className="relative">
                  <select
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                    className="w-full h-16 px-6 border border-gray-300 rounded-[20px] appearance-none text-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    style={{
                      color: '#555555',
                      fontFamily: 'Poppins',
                      fontSize: '18px'
                    }}
                  >
                    {topics.map(topic => (
                      <option key={topic} value={topic}>{topic}</option>
                    ))}
                  </select>
                  <ChevronDown
                    className="absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-none"
                    size={24}
                    style={{ color: '#555555' }}
                  />
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <button
                    type="button"
                    onClick={() => setCustomDialog({ isOpen: true, type: 'topic' })}
                    className="flex items-center px-4 py-2 rounded-lg transition-all duration-200 hover:shadow-md"
                    style={{ 
                      width: '133px',
                      height: '35px',
                      backgroundColor: '#5D1555',
                      color: 'white',
                      fontSize: '14px',
                    }}
                  >
                    <Plus size={16} className="mr-2" />
                    Add Topic
                  </button>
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
                    className="w-full h-16 px-6 border border-gray-300 rounded-[20px] appearance-none text-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    style={{
                      color: '#555555',
                      fontFamily: 'Poppins',
                      fontSize: '18px'
                    }}
                  >
                    {gradeOptions.length > 0 ? (
                      gradeOptions.map(opt => (
                        <option key={opt.id} value={String(opt.id)}>{opt.label}</option>
                      ))
                    ) : (
                      <option value={examData.grade}>Loading…</option>
                    )}
                  </select>
                  <ChevronDown
                    className="absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-none"
                    size={24}
                    style={{ color: '#555555' }}
                  />
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <button
                    type="button"
                    onClick={() => setCustomDialog({ isOpen: true, type: 'grade' })}
                    className="flex items-center px-4 py-2 rounded-lg transition-all duration-200 hover:shadow-md"
                    style={{ 
                      width: '133px',
                      height: '35px',
                      backgroundColor: '#5D1555',
                      color: 'white',
                      fontSize: '14px',
                    }}
                  >
                    <Plus size={16} className="mr-2" />
                    Add Grade
                  </button>
                </div>
              </div>
            </div>

            {/* Upload/Manual Toggle */}
            <div className="flex items-center justify-center">
              <div className="flex bg-gray-100 rounded-full p-1" style={{ backgroundColor: '#F7F7F7', width: '312px', height: '56px' }}>
                <button
                  onClick={() => handleExamDataChange('creationMethod', 'upload')}
                  className={`flex items-center px-4 py-3 rounded-full transition-all ${examData.creationMethod === 'upload'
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
                  className={`flex items-center px-4 py-3 rounded-full transition-all ${examData.creationMethod === 'manual'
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

          {examData.creationMethod === 'manual' && (
            <div className="space-y-8">

              {questions.map((question, index) => (
                <div key={question.id}>
                  {renderQuestionCard(question, index)}
                </div>
              ))}

              <div className="flex justify-center">
                <button
                  onClick={addNewQuestion}
                  className="flex items-center px-6 py-3 border-2 rounded-[20px] transition-colors hover:shadow-md"
                  style={{
                    borderColor: '#5D1555',
                    color: '#5D1555',
                    width: '200px',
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
              className="transition-colors flex items-center justify-center hover:shadow-lg"
              style={{
                background: '#5D1555',
                borderRadius: '20px',
                width: '1136px',
                height: '64px',
                padding: '10px 120px',
                color: '#FFFFFF',
                fontFamily: 'Poppins',
                fontWeight: 500 as const,
                fontSize: '20px',
                lineHeight: '30px'
              }}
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

      {/* Exams Data Display */}
      {examsData && (
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="bg-white rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Available Exams ({examsData.count})</h3>
            {examsLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="animate-spin h-6 w-6 mr-2" />
                Loading exams...
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {examsData.results.slice(0, 6).map((exam) => (
                  <div key={exam.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <h4 className="font-medium text-gray-900">{exam.title}</h4>
                    <p className="text-sm text-gray-600">{exam.paper_label}</p>
                    <p className="text-xs text-gray-500">{exam.year} - {exam.month}</p>
                    <div className="mt-2 text-xs text-gray-500">
                      {exam.items.length} questions
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Custom Data Dialogs */}
      <CustomDataDialog
        isOpen={customDialog.isOpen}
        onClose={() => setCustomDialog({ isOpen: false, type: 'subject' })}
        type={customDialog.type}
        subjectId={parseInt(examData.subject)}
        onSuccess={handleCustomDataSuccess}
      />
    </div>
  );
};

export default ExamCreator;