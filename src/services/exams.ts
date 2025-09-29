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


export interface ExamQuestionCreate {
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
  const data = res.data as unknown;

  // Shape 1: { success, data }
  if (
    data && typeof data === 'object' && 'success' in (data as Record<string, unknown>) &&
    'data' in (data as Record<string, unknown>)
  ) {
    const d = (data as { data: unknown }).data;
    if (Array.isArray(d)) return { results: d as ExamDto[] };
    if (d && typeof d === 'object' && 'results' in (d as Record<string, unknown>)) {
      const pr = d as PaginatedResponse<ExamDto>;
      return { count: pr.count, next: pr.next, previous: pr.previous, results: pr.results || [] };
    }
  }

  // Shape 2: Paginated { count, results }
  if (data && typeof data === 'object' && 'results' in (data as Record<string, unknown>)) {
    const pr = data as PaginatedResponse<ExamDto>;
    return { count: pr.count, next: pr.next, previous: pr.previous, results: pr.results || [] };
  }

  // Shape 3: plain array
  if (Array.isArray(data)) {
    return { results: data as ExamDto[] };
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
  await api.delete(`/api/exams/${id}/`);
}


