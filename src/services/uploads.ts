import { api } from './api';

export async function uploadAudio(file: File, onProgress?: (percent: number) => void) {
  const form = new FormData();
  form.append('file', file);
  const res = await api.post('/api/uploads/audio/', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (e) => {
      if (onProgress && e.total) onProgress(Math.round((e.loaded * 100) / e.total));
    }
  });
  return res.data;
}

export async function uploadFile(file: File, endpoint: string, onProgress?: (percent: number) => void) {
  const form = new FormData();
  form.append('file', file);
  const res = await api.post(endpoint, form, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (e) => {
      if (onProgress && e.total) onProgress(Math.round((e.loaded * 100) / e.total));
    }
  });
  return res.data;
}


