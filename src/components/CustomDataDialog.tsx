'use client';

import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { createCustomSubject, createCustomGrade, createCustomTopic } from '@/services/customData';
import Swal from 'sweetalert2';

interface CustomDataDialogProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'subject' | 'grade' | 'topic';
  subjectId?: number;
  onSuccess: (data: { id: number; name: string }) => void;
}

export default function CustomDataDialog({ isOpen, onClose, type, subjectId, onSuccess }: CustomDataDialogProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    order: 1
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let result;
      if (type === 'subject') {
        result = await createCustomSubject({ name: formData.name, order: formData.order });
      } else if (type === 'grade') {
        result = await createCustomGrade({ name: formData.name, order: formData.order });
      } else if (type === 'topic') {
        result = await createCustomTopic({
          subject: subjectId || 0,
          name: formData.name,
          description: formData.description,
          order: formData.order,
          is_active: true
        });
      }

      if (result) {
        await Swal.fire({ icon: 'success', title: 'Created', timer: 1400, showConfirmButton: false });
        onSuccess({ id: result.id, name: formData.name });
        setFormData({ name: '', description: '', order: 1 });
        onClose();
      }
    } catch (error) {
      const err = error as { message?: string; response?: { status?: number; data?: unknown } };
      const status = err?.response?.status;
      const details = (() => { try { return JSON.stringify(err?.response?.data); } catch { return String(err?.response?.data || ''); } })();
      console.error('Error creating custom data:', error);
      await Swal.fire({
        icon: 'error',
        title: 'Creation failed',
        text: status ? `Server returned ${status}. ${err?.message || ''}` : (err?.message || 'Please try again.'),
        footer: details ? `<pre style="text-align:left;white-space:pre-wrap">${details}</pre>` : undefined
      });
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative bg-white rounded-2xl p-6 w-full max-w-md mx-auto my-12 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">
            Add Custom {type.charAt(0).toUpperCase() + type.slice(1)}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder={`Enter ${type} name`}
              required
            />
          </div>

          {type === 'topic' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                rows={3}
                placeholder="Enter topic description"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Order
            </label>
            <input
              type="number"
              value={formData.order}
              onChange={(e) => setFormData(prev => ({ ...prev, order: parseInt(e.target.value) || 1 }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              min="1"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !formData.name.trim()}
              className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Creating...
                </>
              ) : (
                <>
                  <Plus size={16} className="mr-2" />
                  Create
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

