'use client';

import { useState } from 'react';

const DEFAULT_REACTIONS = [
  { id: 'check', emoji: '✅' },
  { id: 'eyes', emoji: '👀' },
  { id: 'raised_hands', emoji: '🙌' },
];

const TOOLBAR_EXTRA = ['😄', '😊', '↩️', '🔖', '⋮'];

export function EmojiTab() {
  const [selected, setSelected] = useState<string[]>(['check', 'eyes', 'raised_hands']);

  return (
    <div className="space-y-6">
      {/* One-click reactions */}
      <div>
        <h2 className="text-base font-bold text-gray-900 mb-1">One-click reactions</h2>
        <p className="text-sm text-gray-600 mb-4">
          Choose the default emoji people will see when they enable one-click reactions
        </p>

        {/* Emoji selector buttons */}
        <div className="flex gap-2 mb-6">
          {DEFAULT_REACTIONS.map((r) => (
            <button
              key={r.id}
              onClick={() =>
                setSelected((prev) =>
                  prev.includes(r.id) ? prev.filter((x) => x !== r.id) : [...prev, r.id]
                )
              }
              className={`w-10 h-10 rounded border text-lg flex items-center justify-center transition-colors ${
                selected.includes(r.id)
                  ? 'border-gray-300 bg-white shadow-sm'
                  : 'border-gray-200 bg-gray-50 opacity-40'
              }`}
            >
              {r.emoji}
            </button>
          ))}
        </div>

        {/* Example label */}
        <p className="text-xs text-gray-500 mb-2">Here&apos;s an example:</p>

        {/* Message preview with floating toolbar */}
        <div className="relative max-w-lg">
          {/* Floating reaction toolbar — top right, overlapping */}
          <div className="absolute -top-4 right-2 z-10 flex items-center gap-0.5 bg-white border border-gray-200 rounded-lg shadow-md px-2 py-1">
            {DEFAULT_REACTIONS.map((r) => (
              <span
                key={r.id}
                className="w-7 h-7 flex items-center justify-center text-base rounded border border-gray-200 bg-white text-sm"
              >
                {r.emoji}
              </span>
            ))}
            {TOOLBAR_EXTRA.map((icon) => (
              <span
                key={icon}
                className="w-7 h-7 flex items-center justify-center text-gray-500 text-base hover:bg-gray-100 rounded cursor-pointer"
              >
                {icon}
              </span>
            ))}
          </div>

          {/* Message card */}
          <div className="border border-gray-200 rounded-lg px-4 pt-6 pb-4 bg-white">
            <div className="flex items-start gap-3">
              {/* Avatar */}
              <div className="w-9 h-9 rounded-full overflow-hidden bg-amber-700 shrink-0 flex items-center justify-center">
                <img
                  src="/setting_avatar.png"
                  alt="Marcel"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-sm text-gray-900">Marcel</span>
                  <span className="text-xs text-gray-400">9:21 PM</span>
                </div>
                <p className="text-sm text-gray-800 mt-0.5">
                  I just reviewed it, and I&apos;m ready to provide feedback
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <hr className="border-gray-200" />

      {/* Custom emoji empty state */}
      <div className="flex items-start justify-between gap-6">
        <div className="flex-1">
          <h2 className="text-base font-bold text-gray-900 mb-2">
            There aren&apos;t any custom emoji in your workspace yet
          </h2>
          <p className="text-sm text-gray-600 mb-5">
            You don&apos;t have to be limited to the standard emoji set. Make your workspace your
            own with custom emoji that mean something to your team.
          </p>
          <div className="flex gap-3">
            <button className="px-4 py-2 text-sm border border-gray-300 rounded text-gray-800 hover:bg-gray-50 transition-colors">
              Add Alias
            </button>
            <button className="px-4 py-2 text-sm bg-[#1a7a4a] text-white rounded hover:bg-[#166040] transition-colors font-medium">
              Add Custom Emoji
            </button>
          </div>
        </div>
        {/* Illustration */}
        <div className="shrink-0 w-36">
          <img
            src="/setting_emoji.png"
            alt="Custom emoji illustration"
            className="w-full h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
}
