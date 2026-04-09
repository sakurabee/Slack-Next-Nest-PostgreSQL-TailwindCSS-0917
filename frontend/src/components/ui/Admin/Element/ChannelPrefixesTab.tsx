'use client';

import { useState } from 'react';
import { XCircle } from 'lucide-react';

type Prefix = {
  id: string;
  prefix: string;
  description: string;
  addedBy: string;
};

const INITIAL_PREFIXES: Prefix[] = [
  { id: '1', prefix: 'help', description: 'For questions, assistance, and resources on a topic', addedBy: 'Slack' },
  { id: '2', prefix: 'proj', description: 'For collaboration on and discussion about a project',  addedBy: 'Slack' },
  { id: '3', prefix: 'team', description: 'For updates and work from a department or team',       addedBy: 'Slack' },
];

export function ChannelPrefixesTab() {
  const [prefixes, setPrefixes] = useState<Prefix[]>(INITIAL_PREFIXES);

  const remove = (id: string) => setPrefixes((prev) => prev.filter((p) => p.id !== id));

  return (
    <div className="space-y-4">
      {/* Description */}
      <p className="text-sm text-gray-700 leading-relaxed">
        Creating guidelines for naming channels is one of the best ways to keep your workspace
        organized. Add a set of standard prefixes to keep channel names consistent and descriptive.
      </p>

      {/* Prefix rows */}
      <div className="divide-y divide-gray-200 border-t border-gray-200">
        {prefixes.map((p) => (
          <div key={p.id} className="flex items-center justify-between py-3 px-1">
            {/* Left: prefix + description */}
            <p className="text-sm text-gray-800">
              <span className="font-bold"># {p.prefix}</span>
              <span className="text-gray-500"> —{p.description}</span>
            </p>
            {/* Right: added by + remove */}
            <div className="flex items-center gap-2 shrink-0 ml-4">
              <span className="text-sm text-gray-400 whitespace-nowrap">Added by {p.addedBy}</span>
              <button
                onClick={() => remove(p.id)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
                aria-label={`Remove ${p.prefix} prefix`}
              >
                <XCircle size={18} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Prefix button */}
      <div>
        <button className="px-4 py-1.5 text-sm border border-gray-400 bg-white hover:bg-gray-50 text-gray-800 rounded transition-colors font-medium">
          Add Prefix
        </button>
      </div>
    </div>
  );
}
