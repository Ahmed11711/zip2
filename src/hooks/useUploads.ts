import { useState } from 'react';
import { uploadAudio, uploadFile } from '@/services/uploads';

export function useUploadAudio() {
  const [progress, setProgress] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function mutate(file: File) {
    setLoading(true);
    setError(null);
    setProgress(0);
    try {
      const res = await uploadAudio(file, (p) => setProgress(p));
      return res;
    } catch (e: unknown) {
      const err = e as { message?: string };
      setError(err.message || 'Audio upload failed');
      throw e;
    } finally {
      setLoading(false);
    }
  }

  return { mutate, progress, loading, error };
}

export function useUploadFile(endpoint: string) {
  const [progress, setProgress] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function mutate(file: File) {
    setLoading(true);
    setError(null);
    setProgress(0);
    try {
      const res = await uploadFile(file, endpoint, (p) => setProgress(p));
      return res;
    } catch (e: unknown) {
      const err = e as { message?: string };
      setError(err.message || 'File upload failed');
      throw e;
    } finally {
      setLoading(false);
    }
  }

  return { mutate, progress, loading, error };
}


