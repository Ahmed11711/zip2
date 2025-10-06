'use client';

import React, { useState } from 'react';
import { Plus, Trash2, ChevronUp, ChevronDown, Mic } from 'lucide-react';

interface RubricStep {
  id: number;
  label: string;
  description: string;
  rule: {
    type: string;
    value: string;
  };
  points: number;
}

interface RubricStepsProps {
  steps: RubricStep[];
  onChange: (steps: RubricStep[]) => void;
  disabled?: boolean;
  questionType?: string;
  onRecordClick?: (questionId: number) => void;
  questionId?: number;
}

export default function RubricSteps({ steps, onChange, disabled = false, questionType, onRecordClick, questionId }: RubricStepsProps) {
  const [nextId, setNextId] = useState(steps.length > 0 ? Math.max(...steps.map(s => s.id)) + 1 : 1);

  const addStep = () => {
    const newStep: RubricStep = {
      id: nextId,
      label: `Step ${steps.length + 1}`,
      description: '',
      rule: {
        type: 'check',
        value: ''
      },
      points: 1
    };
    setNextId(nextId + 1);
    onChange([...steps, newStep]);
  };

  const removeStep = (id: number) => {
    onChange(steps.filter(step => step.id !== id));
  };

  const updateStep = (id: number, field: 'label' | 'description' | 'points', value: string | number) => {
    onChange(steps.map(step => 
      step.id === id ? { ...step, [field]: value } : step
    ));
  };

  const updateRule = (id: number, field: 'type' | 'value', value: string) => {
    onChange(steps.map(step => 
      step.id === id ? { 
        ...step, 
        rule: { ...step.rule, [field]: value }
      } : step
    ));
  };

  const moveStep = (id: number, direction: 'up' | 'down') => {
    const currentIndex = steps.findIndex(step => step.id === id);
    if (
      (direction === 'up' && currentIndex === 0) ||
      (direction === 'down' && currentIndex === steps.length - 1)
    ) {
      return;
    }

    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    const newSteps = [...steps];
    [newSteps[currentIndex], newSteps[newIndex]] = [newSteps[newIndex], newSteps[currentIndex]];
    onChange(newSteps);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-medium text-gray-900"> Steps of your solution</h4>
        <button
          type="button"
          onClick={questionType === 'Listening' && onRecordClick && questionId ? () => onRecordClick(questionId) : addStep}
          disabled={disabled}
          className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {questionType === 'Listening' ? (
            <>
              <Mic className="h-4 w-4 mr-1" />
              Record Step
            </>
          ) : (
            <>
              <Plus className="h-4 w-4 mr-1" />
              Add Step
            </>
          )}
        </button>
      </div>

      {steps.length === 0 && (
        <div className="text-center py-6 border-2 border-dashed border-gray-300 rounded-lg">
          <p className="text-sm text-gray-500">No rubric steps added yet</p>
          <p className="text-xs text-gray-400 mt-1">Click &ldquo;Add Step&rdquo; to create grading criteria</p>
        </div>
      )}

      <div className="space-y-3">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start space-x-3">
              {/* Drag Handle */}
              <div className="flex flex-col space-y-1 mt-1">
                <button
                  type="button"
                  onClick={() => moveStep(step.id, 'up')}
                  disabled={disabled || index === 0}
                  className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveStep(step.id, 'down')}
                  disabled={disabled || index === steps.length - 1}
                  className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>

              {/* Step Content */}
              <div className="flex-1 space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Step Label
                    </label>
                    <input
                      type="text"
                      value={step.label}
                      onChange={(e) => updateStep(step.id, 'label', e.target.value)}
                      disabled={disabled}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 disabled:bg-gray-50 disabled:cursor-not-allowed"
                      placeholder="e.g., Step 1: Identify Variables"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Points
                    </label>
                    <input
                      type="number"
                      value={step.points}
                      onChange={(e) => updateStep(step.id, 'points', parseInt(e.target.value) || 0)}
                      disabled={disabled}
                      min="0"
                      step="0.5"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 disabled:bg-gray-50 disabled:cursor-not-allowed"
                      placeholder="Points"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={step.description}
                    onChange={(e) => updateStep(step.id, 'description', e.target.value)}
                    disabled={disabled}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 disabled:bg-gray-50 disabled:cursor-not-allowed"
                    placeholder="Describe what this step expects from the student..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Rule Type
                    </label>
                    <select
                      value={step.rule.type}
                      onChange={(e) => updateRule(step.id, 'type', e.target.value)}
                      disabled={disabled}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 disabled:bg-gray-50 disabled:cursor-not-allowed"
                    >
                      <option value="check">Check</option>
                      <option value="formula">Formula</option>
                      <option value="exact_match">Exact Match</option>
                      <option value="contains">Contains</option>
                      <option value="range">Range</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Rule Value
                    </label>
                    <input
                      type="text"
                      value={step.rule.value}
                      onChange={(e) => updateRule(step.id, 'value', e.target.value)}
                      disabled={disabled}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 disabled:bg-gray-50 disabled:cursor-not-allowed"
                      placeholder="e.g., x, ax+b, 42, etc."
                    />
                  </div>
                </div>
              </div>

              {/* Remove Button */}
              <button
                type="button"
                onClick={() => removeStep(step.id)}
                disabled={disabled}
                className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {steps.length > 0 && (
        <div className="text-xs text-gray-500 bg-gray-50 px-3 py-2 rounded-md">
          <strong>Tip:</strong> These steps will be used to evaluate student responses. 
          Make sure each step is clear and specific.
        </div>
      )}
    </div>
  );
}
