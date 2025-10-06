import { api } from './api';

export interface SubjectDto { id: number; name?: string; title?: string }
export interface GradeDto { id: number; name: string; order?: number }
export interface QuestionLite { id: number; text?: string; prompt?: string }
export interface TopicDto { id: number; name: string; subject?: number; description?: string }

function normalizeArrayOrPaginated<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data as T[];
  if (data && typeof data === 'object' && 'results' in (data as Record<string, unknown>)) {
    const obj = data as Record<string, unknown>;
    const results = obj.results as unknown;
    return Array.isArray(results) ? (results as T[]) : [];
  }
  return [];
}

export async function fetchSubjects(): Promise<SubjectDto[]> {
  const res = await api.get('/api/subjects/');
  return normalizeArrayOrPaginated<SubjectDto>(res.data);
}

export async function fetchGrades(): Promise<GradeDto[]> {
  const res = await api.get('/api/grades/');
  return normalizeArrayOrPaginated<GradeDto>(res.data);
}

export async function fetchQuestionsLite(): Promise<QuestionLite[]> {
  const res = await api.get('/api/questions/');
  return normalizeArrayOrPaginated<QuestionLite>(res.data);
}

export async function fetchTopics(subjectId?: number): Promise<TopicDto[]> {
  const res = await api.get('/api/topics/', { params: subjectId ? { subject: subjectId } : undefined });
  return normalizeArrayOrPaginated<TopicDto>(res.data);
}


