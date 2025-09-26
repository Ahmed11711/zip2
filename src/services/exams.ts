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

export interface ExamItemCreate {
  question?: number;
  new_question?: NewQuestionCreate;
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
  items: ExamItemCreate[];
}

export async function listExams(params?: Record<string, unknown>): Promise<PaginatedResponse<ExamDto>> {
  const res = await api.get('/api/exams/', { params });
  const data = res.data as unknown;
  if (Array.isArray(data)) {
    return { results: data as ExamDto[] };
  }
  return data as PaginatedResponse<ExamDto>;
}

export async function getExam(id: string): Promise<ExamDto> {
  const res = await api.get(`/api/exams/${id}/`);
  return res.data;
}

export async function createExam(payload: ExamCreate): Promise<{ id: number } & Record<string, unknown>> {
  const res = await api.post('/api/exams/', payload);
  return res.data;
}

export async function updateExam(id: string, payload: Partial<ExamDto>): Promise<ExamDto> {
  const res = await api.patch(`/api/exams/${id}/`, payload);
  return res.data;
}

export async function deleteExam(id: string): Promise<void> {
  await api.delete(`/api/exams/${id}`);
}


