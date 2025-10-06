import React, { useState } from 'react';

export interface GraphFormValues {
  prompt: string;
  reference_image_url?: string;
}

export default function GraphForm({ initial, onSubmit, loading }: { initial?: Partial<GraphFormValues>; onSubmit: (values: GraphFormValues) => Promise<void> | void; loading?: boolean; }) {
  const [prompt, setPrompt] = useState<string>(initial?.prompt || '');
  const [referenceUrl, setReferenceUrl] = useState<string>(initial?.reference_image_url || '');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSubmit({ prompt, reference_image_url: referenceUrl });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-gray-700 mb-1">Prompt</label>
        <textarea className="w-full border rounded-md px-3 py-2 text-sm" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
      </div>
      <div>
        <label className="block text-sm text-gray-700 mb-1">Reference image URL</label>
        <input className="w-full border rounded-md px-3 py-2 text-sm" value={referenceUrl} onChange={(e) => setReferenceUrl(e.target.value)} />
      </div>
      <div>
        <button disabled={loading} className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm disabled:opacity-50">Save Graph</button>
      </div>
    </form>
  );
}


