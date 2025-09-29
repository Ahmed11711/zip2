import { api } from './api';

export interface ExamListItem {
  id: number;
  subject: number;
  grade: number;
  title: string;
  paper_label: string;
  year: number;
  month: string;
  is_active: boolean;
  meta: {
    passing_score: number;
    duration_minutes: number;
  };
  items: Array<{
    question: number;
    order: number;
    points: string;
    section: string;
    question_data: {
      id: number;
      text: string;
      qtype: string;
      max_score: number;
      options?: Array<{
        id: number;
        text: string;
        value: string;
        order: number;
        is_correct: boolean;
        explanation: string;
      }>;
      max_canvas_width?: number;
      max_canvas_height?: number;
      audio_instructions?: string;
      max_duration_seconds?: number;
      accepted_formats?: string[];
      question_audio_url?: string;
      has_audio_prompt?: boolean;
    };
  }>;
}

export interface ExamsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: ExamListItem[];
}

export async function fetchExams(params?: Record<string, unknown>): Promise<ExamsResponse> {
  const res = await api.get('/api/exams/', { params });
  return res.data as ExamsResponse;
}

