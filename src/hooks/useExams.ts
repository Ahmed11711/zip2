import { useEffect, useMemo, useState } from 'react';
import { listExams, createExam, updateExam, deleteExam, PaginatedResponse, ExamDto, ExamCreate } from '@/services/exams';
import type { ApiError } from '@/services/api';

export function useFetchExams(params: Record<string, unknown>, enabled: boolean = true) {
  const [data, setData] = useState<PaginatedResponse<ExamDto> | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const stableParams = useMemo(() => ({ ...params }), [params]);

  useEffect(() => {
    const controller = new AbortController();
    if (!enabled) {
      setLoading(false);
      return () => controller.abort();
    }
    setLoading(true);
    setError(null);

    listExams(stableParams)
      .then((res: PaginatedResponse<ExamDto>) => setData(res))
      .catch((e: ApiError) => {
        if (e?.message !== 'canceled') setError(e.message || 'Failed to load exams');
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [stableParams, enabled]);

  return { data, loading, error };
}

export function useCreateExam() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function mutate(payload: ExamCreate) {
    setLoading(true);
    setError(null);
    try {
      const res = await createExam(payload);
      return res;
    } catch (e: unknown) {
      const err = e as { message?: string };
      setError(err.message || 'Failed to create exam');
      throw e;
    } finally {
      setLoading(false);
    }
  }

  return { mutate, loading, error };
}

export function useUpdateExam() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function mutate(id: string, payload: Partial<ExamDto>) {
    setLoading(true);
    setError(null);
    try {
      const res = await updateExam(id, payload);
      return res;
    } catch (e: unknown) {
      const err = e as { message?: string };
      setError(err.message || 'Failed to update exam');
      throw e;
    } finally {
      setLoading(false);
    }
  }

  return { mutate, loading, error };
}

export function useDeleteExam() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function mutate(id: string) {
    setLoading(true);
    setError(null);
    try {
      await deleteExam(id);
    } catch (e: unknown) {
      const err = e as { message?: string };
      setError(err.message || 'Failed to delete exam');
      throw e;
    } finally {
      setLoading(false);
    }
  }

  return { mutate, loading, error };
}


