import React, { useMemo, useState } from 'react';
import MCQForm, { MCQFormValues } from '@/components/data-entry/forms/MCQForm';
import WrittenForm, { WrittenFormValues } from '@/components/data-entry/forms/WrittenForm';
import GraphForm, { GraphFormValues } from '@/components/data-entry/forms/GraphForm';
import RecordingForm, { RecordingFormValues } from '@/components/data-entry/forms/RecordingForm';
import FileUploadForm, { FileUploadFormValues } from '@/components/data-entry/forms/FileUploadForm';
import { useCreateQuestion } from '@/hooks/useQuestions';

type QuestionTab = 'written' | 'mcq' | 'graph' | 'recording' | 'file';

interface QuestionCreatorProps {
  examId: string;
  onCreated?: () => void;
  fileUploadEndpoint: string;
}

type SubmitValues = MCQFormValues | WrittenFormValues | GraphFormValues | RecordingFormValues | FileUploadFormValues;

export default function QuestionCreator({ examId, onCreated, fileUploadEndpoint }: QuestionCreatorProps) {
  const [active, setActive] = useState<QuestionTab>('written');
  const { mutate, loading, error } = useCreateQuestion();

  const tabs: { key: QuestionTab; label: string }[] = useMemo(() => ([
    { key: 'written', label: 'Written' },
    { key: 'mcq', label: 'MCQ' },
    { key: 'graph', label: 'Graph/Image' },
    { key: 'recording', label: 'Recording' },
    { key: 'file', label: 'File' }
  ]), []);

  async function handleSubmit(values: SubmitValues) {
    let payload: Record<string, unknown> = { exam: examId, type: active, prompt: (values as { prompt?: string }).prompt };
    if (active === 'written') {
      const v = values as WrittenFormValues;
      payload = { ...payload, max_score: v.max_score, rubric: v.rubric };
    } else if (active === 'mcq') {
      const v = values as MCQFormValues;
      payload = { ...payload, options: v.options, shuffle: v.shuffle };
    } else if (active === 'graph') {
      const v = values as GraphFormValues;
      payload = { ...payload, reference_image_url: v.reference_image_url };
    } else if (active === 'recording') {
      const v = values as RecordingFormValues;
      payload = { ...payload, max_duration_sec: v.max_duration_sec, audio_url: v.audio_url };
    } else if (active === 'file') {
      const v = values as FileUploadFormValues;
      payload = { ...payload, allowed_types: v.allowed_types, max_size_mb: v.max_size_mb, file_url: v.file_url };
    }
    await mutate(payload);
    if (onCreated) onCreated();
  }

  return (
    <div className="border rounded-xl p-4 bg-white">
      <div className="flex items-center gap-2 mb-4">
        {tabs.map((t) => (
          <button
            key={t.key}
            className={`px-3 py-1.5 rounded-full text-sm border ${active === t.key ? 'bg-purple-600 text-white border-purple-600' : 'text-gray-700 border-gray-300 hover:bg-gray-50'}`}
            onClick={() => setActive(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {error && <div className="text-sm text-red-600 mb-2">{error}</div>}
      {active === 'written' && (
        <WrittenForm onSubmit={handleSubmit} loading={loading} />
      )}
      {active === 'mcq' && (
        <MCQForm onSubmit={handleSubmit} loading={loading} />
      )}
      {active === 'graph' && (
        <GraphForm onSubmit={handleSubmit} loading={loading} />
      )}
      {active === 'recording' && (
        <RecordingForm onSubmit={handleSubmit} />
      )}
      {active === 'file' && (
        <FileUploadForm uploadEndpoint={fileUploadEndpoint} onSubmit={handleSubmit} />
      )}
    </div>
  );
}


