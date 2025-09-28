import { api } from './api';

export interface ExamDto {
  id: string;
  title?: string;
  subject: string;
  grade: number | string;
  paper?: string;
  date?: string;
  status?: string;
  difficulty?: string;
  questionCount?: number;
  createdAt?: string;
}

export interface PaginatedResponse<T> {
  count?: number;
  next?: string | null;
  previous?: string | null;
  results: T[];
}

// Creation schema matching backend
export type QuestionType = 'free_text' | 'mcq' | 'graph' | 'recording' | 'file';

export interface ExamOptionCreate {
  text: string;
  value: string;
  is_correct: boolean;
  explanation: string;
  order: number;
}

export interface ExamSolutionCreate {
  question?: number;
  rubric: string;
  givens: string;
  is_published: boolean;
}

export interface NewQuestionCreate {
  qtype: QuestionType;
  text: string;
  order: number;
  max_score: string;
  max_canvas_width: number;
  max_canvas_height: number;
  options: ExamOptionCreate[];
  solution: ExamSolutionCreate;
}

export interface ExamOptionCreate {
  text: string;
  value: string;
  is_correct: boolean;
  explanation: string;
  order: number;
}

export interface ExamSolutionCreate {
  question: number;
  rubric: string;
  givens: string;
  is_published: boolean;
}

export interface NewQuestionCreate {
  qtype: string;
  text: string;
  order: number;
  max_score: string;
  max_canvas_width: number;
  max_canvas_height: number;
  options: ExamOptionCreate[];
  solution: ExamSolutionCreate;
}

export interface ExamQuestionCreate {
  question: number;
  new_question: NewQuestionCreate;
  order: number;
  points: string;
  section: string;
}

export interface ExamCreate {
  subject: number;
  grade: number;
  title: string;
  paper_label: string;
  year: number;
  month: string;
  is_active: boolean;
  meta: string;
  questions: ExamQuestionCreate[];
}

export async function listExams(params?: Record<string, unknown>): Promise<PaginatedResponse<ExamDto>> {
  const res = await api.get('/api/exams/', { params });
  const response = res.data as { success: boolean; data: ExamDto[]; message: string };
  
  if (response.success && Array.isArray(response.data)) {
    return { results: response.data };
  }
  
  // Fallback for direct array response
  if (Array.isArray(res.data)) {
    return { results: res.data as ExamDto[] };
  }
  
  return { results: [] };
}

export async function getExam(id: string): Promise<ExamDto> {
  const res = await api.get(`/api/exams/${id}/`);
  const response = res.data as { success: boolean; data: ExamDto; message: string };
  
  if (response.success && response.data) {
    return response.data;
  }
  
  return res.data as ExamDto;
}

export async function createExam(payload: ExamCreate): Promise<{ id: number } & Record<string, unknown>> {
  const res = await api.post('/api/exams/create_with_questions/', payload);
  const response = res.data as { success: boolean; data: { id: string } & Record<string, unknown>; message: string };
  
  if (response.success && response.data) {
    const { id, ...rest } = response.data;
    return { id: parseInt(id), ...rest };
  }
  
  return res.data as { id: number } & Record<string, unknown>;
}

export async function updateExam(id: string, payload: Partial<ExamDto>): Promise<ExamDto> {
  const res = await api.patch(`/api/exams/${id}/`, payload);
  const response = res.data as { success: boolean; data: ExamDto; message: string };
  
  if (response.success && response.data) {
    return response.data;
  }
  
  return res.data as ExamDto;
}

export async function deleteExam(id: string): Promise<void> {
  await api.delete(`/api/exams/${id}`);
}


