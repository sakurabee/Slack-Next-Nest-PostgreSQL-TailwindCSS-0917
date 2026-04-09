'use client';

import { useState } from 'react';

type StatusRow = {
  id: string;
  emoji: string;
  label: string;
  clearAfter: string;
};

const CLEAR_OPTIONS = ["Don't clear", '30 minutes', '1 hour', '4 hours', 'Today', 'This week'];

const INITIAL_STATUSES: StatusRow[] = [
  { id: '1', emoji: '📅', label: 'In a meeting',      clearAfter: '1 hour'     },
  { id: '2', emoji: '🚌', label: 'Commuting',         clearAfter: '30 minutes' },
  { id: '3', emoji: '🤒', label: 'Out sick',          clearAfter: 'Today'      },
  { id: '4', emoji: '🌴', label: 'Vacationing',       clearAfter: "Don't clear" },
  { id: '5', emoji: '🏠', label: 'Working remotely',  clearAfter: 'Today'      },
];

export function StatusesTab() {
  const [statuses, setStatuses] = useState<StatusRow[]>(INITIAL_STATUSES);
  const [focusedId, setFocusedId] = useState<string | null>('1');

  const updateLabel = (id: string, value: string) =>
    setStatuses((prev) => prev.map((s) => (s.id === id ? { ...s, label: value } : s)));

  const updateClear = (id: string, value: string) =>
    setStatuses((prev) => prev.map((s) => (s.id === id ? { ...s, clearAfter: value } : s)));

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">Suggested statuses</h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          Anyone can write their own status, and Slack offers a few suggestions to get you started.
          If you&apos;d like, you can customize these suggestions for your workspace.
        </p>
      </div>

      {/* Table */}
      <div>
        {/* Column headers */}
        <div className="flex items-center justify-between mb-2 px-0.5">
          <span className="text-sm font-semibold text-gray-800">Status</span>
          <span className="text-sm font-semibold text-gray-800 mr-2">By default, clear after:</span>
        </div>

        {/* Rows */}
        <div className="space-y-2">
          {statuses.map((s) => (
            <div key={s.id} className="flex items-center gap-3">
              {/* Status input */}
              <div
                className={`flex items-center gap-2 flex-1 border rounded-md px-3 py-2 bg-white transition-colors ${
                  focusedId === s.id ? 'border-blue-400 ring-2 ring-blue-100' : 'border-gray-300'
                }`}
              >
                <span className="text-base leading-none">{s.emoji}</span>
                <input
                  type="text"
                  value={s.label}
                  onChange={(e) => updateLabel(s.id, e.target.value)}
                  onFocus={() => setFocusedId(s.id)}
                  onBlur={() => setFocusedId(null)}
                  className="flex-1 text-sm text-gray-800 outline-none bg-transparent"
                />
              </div>

              {/* Clear-after dropdown */}
              <select
                value={s.clearAfter}
                onChange={(e) => updateClear(s.id, e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-800 bg-white appearance-none pr-7 bg-no-repeat cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
                  backgroundPosition: 'right 8px center',
                  minWidth: '120px',
                }}
              >
                {CLEAR_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* Save button — right aligned */}
      <div className="flex justify-end">
        <button className="px-5 py-2 text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 rounded transition-colors font-medium">
          Save
        </button>
      </div>

      {/* Tips */}
      <div>
        <p className="text-sm font-bold text-gray-900 mb-1">Tips for statuses:</p>
        <ul className="list-disc list-outside pl-5 space-y-0.5 text-sm text-gray-700">
          <li>Keep it short</li>
          <li>Avoid acronyms</li>
          <li>Pick the perfect emoji: this is key.</li>
        </ul>
      </div>
    </div>
  );
}
