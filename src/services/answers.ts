import { api } from './api';

export interface CreateAnswerPayload {
  response?: number;
  question: number | string;
  text_answer?: string;
  selected_values?: string;
  image?: string;
  strokes?: string;
  audio?: string;
  // Optional direct file uploads
  imageFile?: File;
  audioFile?: File;
}

export async function createAnswer(payload: CreateAnswerPayload) {
  const { imageFile, audioFile, ...rest } = payload;
  if (imageFile || audioFile) {
    const form = new FormData();
    Object.entries(rest).forEach(([k, v]) => {
      if (v !== undefined && v !== null) form.append(k, String(v));
    });
    if (imageFile) form.append('image', imageFile);
    if (audioFile) form.append('audio', audioFile);
    const res = await api.post('/api/answers/', form, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data;
  }
  const res = await api.post('/api/answers/', rest);
  return res.data;
}


