import axios, { AxiosError } from 'axios';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://192.168.1.15:8001',
  timeout: 20000,
  withCredentials: false,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const defaultBasic = 'Basic YWRtaW46YWRtaW5wYXNzd29yZA=='; // admin:adminpassword
  const authHeader = process.env.NEXT_PUBLIC_API_AUTH || defaultBasic;
  config.headers = config.headers ?? {};
  if (!('Authorization' in config.headers)) {
    (config.headers as Record<string, string>).Authorization = authHeader;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<unknown>) => {
    const data = (error.response?.data ?? {}) as Record<string, unknown>;
    const message = (data.message as string) || (data.detail as string) || error.message || 'Request failed';
    const normalized = { message, status: error.response?.status, details: data } as const;
    return Promise.reject(normalized);
  }
);

export type ApiError = { message: string; status?: number; details?: Record<string, unknown> };


