import { useState } from 'react';
import { createAnswer, CreateAnswerPayload } from '@/services/answers';

export function useCreateAnswer() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function mutate(payload: CreateAnswerPayload) {
    setLoading(true);
    setError(null);
    try {
      const res = await createAnswer(payload);
      return res;
    } catch (e: unknown) {
      const err = e as { message?: string };
      setError(err.message || 'Failed to create answer');
      throw e;
    } finally {
      setLoading(false);
    }
  }

  return { mutate, loading, error };
}


