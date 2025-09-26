import React, { useState } from 'react';
import { useUploadFile } from '@/hooks/useUploads';

export interface FileUploadFormValues {
  prompt: string;
  allowed_types?: string[];
  max_size_mb?: number;
  file_url?: string;
}

export default function FileUploadForm({ initial, uploadEndpoint, onSubmit }: { initial?: Partial<FileUploadFormValues>; uploadEndpoint: string; onSubmit: (values: FileUploadFormValues) => Promise<void> | void; }) {
  const [prompt, setPrompt] = useState<string>(initial?.prompt || '');
  const [allowed, setAllowed] = useState<string>((initial?.allowed_types || []).join(','));
  const [maxSize, setMaxSize] = useState<number>(initial?.max_size_mb || 0);
  const [fileUrl, setFileUrl] = useState<string>(initial?.file_url || '');
  const { mutate, progress, loading, error } = useUploadFile(uploadEndpoint);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await mutate(file);
    setFileUrl(res?.url || res?.file_url || '');
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const allowedTypes = allowed.split(',').map((s) => s.trim()).filter(Boolean);
    await onSubmit({ prompt, allowed_types: allowedTypes, max_size_mb: maxSize, file_url: fileUrl });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-gray-700 mb-1">Prompt</label>
        <textarea className="w-full border rounded-md px-3 py-2 text-sm" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <label className="block text-sm text-gray-700 mb-1">Allowed types (comma)</label>
          <input className="w-full border rounded-md px-3 py-2 text-sm" value={allowed} onChange={(e) => setAllowed(e.target.value)} />
        </div>
        <div className="flex-1">
          <label className="block text-sm text-gray-700 mb-1">Max size (MB)</label>
          <input type="number" className="w-full border rounded-md px-3 py-2 text-sm" value={maxSize} onChange={(e) => setMaxSize(Number(e.target.value))} />
        </div>
      </div>
      <div>
        <label className="block text-sm text-gray-700 mb-1">Upload file</label>
        <input type="file" onChange={handleFileChange} />
        {loading && <div className="text-sm text-gray-500">Uploading... {progress}%</div>}
        {error && <div className="text-sm text-red-600">{error}</div>}
        {fileUrl && <div className="text-sm text-green-600">Uploaded</div>}
      </div>
      <div>
        <button disabled={loading} className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm disabled:opacity-50">Save File Question</button>
      </div>
    </form>
  );
}


