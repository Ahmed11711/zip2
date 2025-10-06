import React, { useState } from 'react';

export interface WrittenFormValues {
  prompt: string;
  max_score?: number;
  rubric?: string;
}

export default function WrittenForm({ initial, onSubmit, loading }: { initial?: Partial<WrittenFormValues>; onSubmit: (values: WrittenFormValues) => Promise<void> | void; loading?: boolean; }) {
  const [prompt, setPrompt] = useState<string>(initial?.prompt || '');
  const [maxScore, setMaxScore] = useState<number>(initial?.max_score || 0);
  const [rubric, setRubric] = useState<string>(initial?.rubric || '');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSubmit({ prompt, max_score: maxScore, rubric });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-gray-700 mb-1">Prompt</label>
        <textarea className="w-full border rounded-md px-3 py-2 text-sm" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <label className="block text-sm text-gray-700 mb-1">Max score</label>
          <input type="number" className="w-full border rounded-md px-3 py-2 text-sm" value={maxScore} onChange={(e) => setMaxScore(Number(e.target.value))} />
        </div>
        <div className="flex-1">
          <label className="block text-sm text-gray-700 mb-1">Rubric</label>
          <input className="w-full border rounded-md px-3 py-2 text-sm" value={rubric} onChange={(e) => setRubric(e.target.value)} />
        </div>
      </div>
      <div>
        <button disabled={loading} className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm disabled:opacity-50">Save Written</button>
      </div>
    </form>
  );
}


