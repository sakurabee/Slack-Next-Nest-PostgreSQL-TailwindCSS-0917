'use client';

import { Plus } from 'lucide-react';

const defaultFields = [
  { label: 'Full name', hint: 'Required for all members', required: true },
  { label: 'Display name', hint: 'Shown in messages and notifications', required: true },
  { label: 'What I do', hint: 'Job title or role', required: false },
  { label: 'Phone number', hint: 'Optional contact info', required: false },
  { label: 'Time zone', hint: 'Auto-detected from browser', required: false },
];

export default function ProfilesPage() {
  return (
    <div className="px-8 py-8 max-w-3xl">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold text-gray-900">Profile fields</h1>
        <button className="flex items-center gap-1 px-4 py-2 bg-green-700 text-white text-sm rounded-md font-medium hover:bg-green-800">
          <Plus size={14} /> Add field
        </button>
      </div>
      <p className="text-sm text-gray-500 mb-6">
        Customize the profile fields that members fill out in your workspace.
      </p>

      <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
        {defaultFields.map((f) => (
          <div key={f.label} className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="text-sm font-medium text-gray-900">{f.label}</p>
              <p className="text-xs text-gray-500 mt-0.5">{f.hint}</p>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full ${f.required ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
              {f.required ? 'Required' : 'Optional'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
