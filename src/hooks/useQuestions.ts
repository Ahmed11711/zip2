import { useState } from 'react';
import { createQuestion, updateQuestion, deleteQuestion, previewAutograde, setSolution, QuestionDto } from '@/services/questions';

export function useCreateQuestion() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function mutate(payload: Partial<QuestionDto>) {
    setLoading(true);
    setError(null);
    try {
      const res = await createQuestion(payload);
      return res;
    } catch (e: unknown) {
      const err = e as { message?: string };
      setError(err.message || 'Failed to create question');
      throw e;
    } finally {
      setLoading(false);
    }
  }

  return { mutate, loading, error };
}

export function useUpdateQuestion() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function mutate(id: string, payload: Partial<QuestionDto>) {
    setLoading(true);
    setError(null);
    try {
      const res = await updateQuestion(id, payload);
      return res;
    } catch (e: unknown) {
      const err = e as { message?: string };
      setError(err.message || 'Failed to update question');
      throw e;
    } finally {
      setLoading(false);
    }
  }

  return { mutate, loading, error };
}

export function useDeleteQuestion() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function mutate(id: string) {
    setLoading(true);
    setError(null);
    try {
      await deleteQuestion(id);
    } catch (e: unknown) {
      const err = e as { message?: string };
      setError(err.message || 'Failed to delete question');
      throw e;
    } finally {
      setLoading(false);
    }
  }

  return { mutate, loading, error };
}

export function usePreviewAutograde() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function mutate(id: string, payload?: Record<string, unknown>) {
    setLoading(true);
    setError(null);
    try {
      const res = await previewAutograde(id, payload);
      return res;
    } catch (e: unknown) {
      const err = e as { message?: string };
      setError(err.message || 'Failed to preview autograde');
      throw e;
    } finally {
      setLoading(false);
    }
  }

  return { mutate, loading, error };
}

export function useSetSolution() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function mutate(id: string, payload: Record<string, unknown>) {
    setLoading(true);
    setError(null);
    try {
      const res = await setSolution(id, payload);
      return res;
    } catch (e: unknown) {
      const err = e as { message?: string };
      setError(err.message || 'Failed to set solution');
      throw e;
    } finally {
      setLoading(false);
    }
  }

  return { mutate, loading, error };
}


