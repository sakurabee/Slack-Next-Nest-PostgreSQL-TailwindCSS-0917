'use client';
import { useState } from 'react';
import { SettingItemType } from '../../../../types/settingsTypes';

type Props = {
  item: SettingItemType;
};

export default function SettingItem({ item }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="px-6 py-4">
      {/* Header row - always visible */}
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900 leading-snug">
            {item.title}
          </p>
          <p className="text-sm text-gray-500 mt-0.5 leading-relaxed">
            {item.desc}
          </p>
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="shrink-0 mt-0.5 px-3 py-1 border border-gray-300 text-xs text-gray-600 rounded hover:bg-gray-50 transition-colors whitespace-nowrap"
        >
          {open ? 'Close' : 'Expand'}
        </button>
      </div>

      {/* Expanded content - only visible when open */}
      {open && (
        <div className="mt-3 space-y-2">
          {item.type === 'checkbox' && (
            <label className="flex items-start gap-2 text-sm text-gray-700 cursor-pointer">
              <input type="checkbox" className="mt-0.5 accent-green-600" />
              <span>{item.options[0].label}</span>
            </label>
          )}

          {item.type === 'radio' && (
            <div className="space-y-2">
              {item.options.map((opt) => (
                <label key={opt.value} className="flex items-start gap-2 text-sm text-gray-700 cursor-pointer">
                  <input type="radio" name={item.id} className="mt-0.5 accent-green-600" />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          )}

          {item.type === 'input' && (
            <input
              type="text"
              placeholder={item.placeholder}
              className="border border-gray-300 px-3 py-1.5 rounded text-sm w-full max-w-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
            />
          )}

          {item.type === 'select' && (
            <select className="border border-gray-300 rounded px-3 py-1.5 text-sm w-full max-w-sm focus:outline-none focus:ring-1 focus:ring-blue-400 bg-white">
              {item.options.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.value}</option>
              ))}
            </select>
          )}

          <div>
            <button className="mt-1 px-4 py-1.5 bg-green-700 hover:bg-green-800 text-white text-sm rounded transition-colors">
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
