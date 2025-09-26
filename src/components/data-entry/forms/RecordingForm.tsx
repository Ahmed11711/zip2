import React, { useState } from 'react';
import { useUploadAudio } from '@/hooks/useUploads';

export interface RecordingFormValues {
  prompt: string;
  max_duration_sec?: number;
  audio_url?: string;
}

export default function RecordingForm({ initial, onSubmit }: { initial?: Partial<RecordingFormValues>; onSubmit: (values: RecordingFormValues) => Promise<void> | void; }) {
  const [prompt, setPrompt] = useState<string>(initial?.prompt || '');
  const [maxDuration, setMaxDuration] = useState<number>(initial?.max_duration_sec || 0);
  const [audioUrl, setAudioUrl] = useState<string>(initial?.audio_url || '');
  const { mutate, progress, loading, error } = useUploadAudio();

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await mutate(file);
    setAudioUrl(res?.url || res?.file_url || '');
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSubmit({ prompt, max_duration_sec: maxDuration, audio_url: audioUrl });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-gray-700 mb-1">Prompt</label>
        <textarea className="w-full border rounded-md px-3 py-2 text-sm" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <label className="block text-sm text-gray-700 mb-1">Max duration (sec)</label>
          <input type="number" className="w-full border rounded-md px-3 py-2 text-sm" value={maxDuration} onChange={(e) => setMaxDuration(Number(e.target.value))} />
        </div>
        <div className="flex-1">
          <label className="block text-sm text-gray-700 mb-1">Upload audio</label>
          <input type="file" accept="audio/*" onChange={handleFileChange} />
          {loading && <div className="text-sm text-gray-500">Uploading... {progress}%</div>}
          {error && <div className="text-sm text-red-600">{error}</div>}
          {audioUrl && <div className="text-sm text-green-600">Uploaded</div>}
        </div>
      </div>
      <div>
        <button disabled={loading} className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm disabled:opacity-50">Save Recording</button>
      </div>
    </form>
  );
}


