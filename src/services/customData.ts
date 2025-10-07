import { api } from './api';

export interface CustomSubject {
  name: string;
  order: number;
}

export interface CustomGrade {
  name: string;
  order: number;
}

export interface CustomTopic {
  subject: number;
  name: string;
  description: string;
  order: number;
  is_active: boolean;
}

export async function createCustomSubject(data: CustomSubject): Promise<{ id: number }> {
  const res = await api.post('/api/auth/subjects/', data);
  return res.data;
}

export async function createCustomGrade(data: CustomGrade): Promise<{ id: number }> {
  const res = await api.post('/api/grades/', data);
  return res.data;
}

export async function createCustomTopic(data: CustomTopic): Promise<{ id: number }> {
  const res = await api.post('/api/topics/', data);
  return res.data;
}

