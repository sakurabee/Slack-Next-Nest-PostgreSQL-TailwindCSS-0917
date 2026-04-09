'use client';

import { useState } from 'react';
import { CLEAR_OPTIONS, INITIAL_STATUSES, SELECT_CHEVRON_STYLE, STATUS_TIPS } from '../../../../temp/customizeConstants';
import type { StatusRow } from '../../../../types/customizeTypes';

export function CustomizeStatusesTab() {
  const [statuses, setStatuses] = useState<StatusRow[]>(INITIAL_STATUSES);
  const [focusedId, setFocusedId] = useState<string | null>('1');

  const updateField = (id: string, field: keyof StatusRow, value: string) =>
    setStatuses((prev) => prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)));

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">Suggested statuses</h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          Anyone can write their own status, and Slack offers a few suggestions to get you started.
          If you&apos;d like, you can customize these suggestions for your workspace.
        </p>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2 px-0.5">
          <span className="text-sm font-semibold text-gray-800">Status</span>
          <span className="text-sm font-semibold text-gray-800 mr-2">By default, clear after:</span>
        </div>

        <div className="space-y-2">
          {statuses.map((s) => (
            <div key={s.id} className="flex items-center gap-3">
              <div className={`flex items-center gap-2 flex-1 border rounded-md px-3 py-2 bg-white transition-colors ${
                focusedId === s.id ? 'border-blue-400 ring-2 ring-blue-100' : 'border-gray-300'
              }`}>
                <span className="text-base leading-none">{s.emoji}</span>
                <input
                  type="text"
                  value={s.label}
                  onChange={(e) => updateField(s.id, 'label', e.target.value)}
                  onFocus={() => setFocusedId(s.id)}
                  onBlur={() => setFocusedId(null)}
                  className="flex-1 text-sm text-gray-800 outline-none bg-transparent"
                />
              </div>
              <select
                value={s.clearAfter}
                onChange={(e) => updateField(s.id, 'clearAfter', e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-800 bg-white appearance-none pr-7 bg-no-repeat cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
                style={SELECT_CHEVRON_STYLE}
              >
                {CLEAR_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button className="px-5 py-2 text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 rounded transition-colors font-medium">
          Save
        </button>
      </div>

      <div>
        <p className="text-sm font-bold text-gray-900 mb-1">Tips for statuses:</p>
        <ul className="list-disc list-outside pl-5 space-y-0.5 text-sm text-gray-700">
          {STATUS_TIPS.map((tip) => <li key={tip}>{tip}</li>)}
        </ul>
      </div>
    </div>
  );
}
