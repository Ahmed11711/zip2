import React, { useState } from 'react';

export interface MCQOption {
  text: string;
  is_correct: boolean;
}

export interface MCQFormValues {
  prompt: string;
  options: MCQOption[];
  shuffle?: boolean;
}

export default function MCQForm({ initial, onSubmit, loading }: { initial?: Partial<MCQFormValues>; onSubmit: (values: MCQFormValues) => Promise<void> | void; loading?: boolean; }) {
  const [prompt, setPrompt] = useState<string>(initial?.prompt || '');
  const [options, setOptions] = useState<MCQOption[]>(initial?.options || [
    { text: '', is_correct: true },
    { text: '', is_correct: false }
  ]);
  const [shuffle, setShuffle] = useState<boolean>(!!initial?.shuffle);

  function updateOption(index: number, next: Partial<MCQOption>) {
    setOptions((prev) => prev.map((opt, i) => i === index ? { ...opt, ...next } : opt));
  }

  function addOption() {
    setOptions((prev) => [...prev, { text: '', is_correct: false }]);
  }

  function removeOption(index: number) {
    setOptions((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSubmit({ prompt, options, shuffle });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-gray-700 mb-1">Prompt</label>
        <textarea className="w-full border rounded-md px-3 py-2 text-sm" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
      </div>
      <div className="space-y-2">
        <div className="text-sm text-gray-700">Options</div>
        {options.map((opt, i) => (
          <div key={i} className="flex items-center gap-2">
            <input className="flex-1 border rounded-md px-3 py-2 text-sm" value={opt.text} onChange={(e) => updateOption(i, { text: e.target.value })} />
            <label className="flex items-center gap-1 text-sm">
              <input type="checkbox" checked={opt.is_correct} onChange={(e) => updateOption(i, { is_correct: e.target.checked })} />
              Correct
            </label>
            <button type="button" onClick={() => removeOption(i)} className="text-sm text-red-600">Remove</button>
          </div>
        ))}
        <button type="button" onClick={addOption} className="text-sm text-purple-600">Add option</button>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={shuffle} onChange={(e) => setShuffle(e.target.checked)} /> Shuffle options
      </label>
      <div>
        <button disabled={loading} className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm disabled:opacity-50">Save MCQ</button>
      </div>
    </form>
  );
}


