'use client';

import { useState } from 'react';
import { DEFAULT_REACTIONS } from '../../../../temp/customize.constants';
import { GreenButton } from './AdminUI';

// Static toolbar — mirrors MessageActionToolbar visually, no event props needed
const TOOLBAR_ICONS = [
  { src: "/images/MessageActionToolbar/check.png", label: "Mark as done" },
  { src: "/images/MessageActionToolbar/eyes.png", label: "Taking a look..."},
  { src: "/images/MessageActionToolbar/reaction.png", label: "Nicely done"},
  { src: '/images/MessageActionToolbar/smile.svg',     label: 'Find another reaction' },
  { src: '/images/MessageActionToolbar/reply.svg',     label: 'Reply in thread'       },
  { src: '/images/MessageActionToolbar/forward.svg',   label: 'Forward message'       },
  { src: '/images/MessageActionToolbar/savelater.svg', label: 'Save for later'        },
  { src: '/images/MessageActionToolbar/more.svg',      label: 'More actions'          },
];

function StaticToolbar({ reactions }: { reactions: typeof DEFAULT_REACTIONS }) {
  return (
    <div className="flex items-center bg-white border border-[#d1cfcf] rounded-[13.5px] px-1 py-1.5 shadow-[0_2px_6px_rgba(0,0,0,0.06)] w-fit h-10">
      
      {TOOLBAR_ICONS.map((icon) => (
        <div key={icon.label} title={icon.label} className="w-7 h-7 flex items-center justify-center rounded hover:bg-gray-100 mx-0.5 cursor-default">
          <img src={icon.src} alt={icon.label} className="w-4 h-4 object-contain" />
        </div>
      ))}
    </div>
  );
}

export function CustomizeEmojiTab() {
  const [selected, setSelected] = useState<string[]>(
    DEFAULT_REACTIONS.map((r) => r.id)
  );

  const toggle = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const selectedReactions = DEFAULT_REACTIONS.filter((r) => selected.includes(r.id));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-gray-900 mb-1">One-click reactions</h2>
        <p className="text-sm text-gray-600 mb-4">
          Choose the default emoji people will see when they enable one-click reactions
        </p>

        <div className="flex gap-2 mb-6">
          {DEFAULT_REACTIONS.map((r) => (
            <button
              key={r.id}
              onClick={() => toggle(r.id)}
              className={`w-8 h-8 rounded border text-lg flex items-center justify-center transition-colors ${
                selected.includes(r.id)
                  ? 'border-gray-300 bg-white shadow-sm'
                  : 'border-gray-200 bg-gray-50 opacity-40'
              }`}
            >
              <img src={r.emoji} alt="" />
            </button>
          ))}
        </div>

        <p className="text-xs text-gray-500 mb-2">Here&apos;s an example:</p>

        <div className="relative max-w-lg">
          {/* Static toolbar floating above the message — UI only */}
          <div className="absolute -top-5 right-2 z-10">
            <StaticToolbar reactions={selectedReactions} />
          </div>

          {/* Message preview */}
          <div className="border border-gray-200 rounded-lg px-4 pt-6 pb-4 bg-white">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full overflow-hidden bg-amber-700 shrink-0">
                <img
                  src="/setting_avatar.png"
                  alt="Marcel"
                  className="w-full h-full object-cover"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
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
            <GreenButton variant="outline">Add Alias</GreenButton>
            <GreenButton>Add Custom Emoji</GreenButton>
          </div>
        </div>
        <div className="shrink-0 w-36">
          <img src="/setting_emoji.png" alt="Custom emoji illustration" className="w-full h-auto object-contain" />
        </div>
      </div>
    </div>
  );
}
