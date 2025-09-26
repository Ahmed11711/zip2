import { useEffect, useState } from 'react';
import { fetchSubjects, fetchGrades, fetchQuestionsLite, SubjectDto, GradeDto } from '@/services/lookups';

export interface QuestionChoice { id: number; label: string }

export function useLookups() {
  const [subjects, setSubjects] = useState<SubjectDto[]>([]);
  const [grades, setGrades] = useState<GradeDto[]>([]);
  const [questions, setQuestions] = useState<QuestionChoice[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    Promise.all([fetchSubjects(), fetchGrades(), fetchQuestionsLite()])
      .then(([subs, grs, qs]) => {
        if (cancelled) return;
        setSubjects(subs);
        setGrades(grs);
        setQuestions(qs.map(q => ({ id: q.id, label: q.text || q.prompt || `Question ${q.id}` })));
      })
      .catch((e: unknown) => {
        const err = e as { message?: string };
        if (!cancelled) setError(err.message || 'Failed to load lookups');
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return { subjects, grades, questions, loading, error };
}


