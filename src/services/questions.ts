import { api } from './api';

export type QuestionType = 'written' | 'mcq' | 'graph' | 'recording' | 'file';

export interface QuestionDto {
  id: string;
  exam: string;
  type: QuestionType;
  prompt: string;
  options?: { text: string; is_correct: boolean }[];
  answerSchema?: unknown;
  assets?: unknown;
}

export async function listQuestions(params?: Record<string, unknown>) {
  const res = await api.get('/api/questions/', { params });
  return res.data;
}

export async function getQuestion(id: string) {
  const res = await api.get(`/api/questions/${id}/`);
  return res.data;
}

export async function createQuestion(payload: Partial<QuestionDto>) {
  const res = await api.post('/api/questions/', payload);
  return res.data;
}

export async function updateQuestion(id: string, payload: Partial<QuestionDto>) {
  const res = await api.patch(`/api/questions/${id}/`, payload);
  return res.data;
}

export async function deleteQuestion(id: string) {
  await api.delete(`/api/questions/${id}/`);
}

export async function previewAutograde(id: string, payload?: Record<string, unknown>) {
  const res = await api.post(`/api/questions/${id}/preview_autograde/`, payload);
  return res.data;
}

export async function setSolution(id: string, payload: Record<string, unknown>) {
  const res = await api.post(`/api/questions/${id}/set_solution/`, payload);
  return res.data;
}


