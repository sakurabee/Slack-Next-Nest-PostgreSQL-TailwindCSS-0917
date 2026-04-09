'use client';

import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { GreenButton } from './BillingUI';
import type { AutomatedMessage } from '../../../../types/customizeTypes';

const COLUMNS = ['When someone says', 'Automated message', 'Last edited by'] as const;
const EMPTY: AutomatedMessage[] = [];

export function CustomizeAutomatedMessagesTab() {
  const [search, setSearch] = useState('');
  const [messages] = useState<AutomatedMessage[]>(EMPTY);

  const filtered = useMemo(
    () =>
      messages.filter(
        (m) =>
          m.trigger.toLowerCase().includes(search.toLowerCase()) ||
          m.message.toLowerCase().includes(search.toLowerCase())
      ),
    [messages, search]
  );

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-700 leading-relaxed">
        You can set up messages that get sent when people in your workspace use your selected
        keywords or phrases. Use to address common questions, for a little bit of fun, or whatever
        you can dream up!
      </p>

      {/* Search + Add */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search automated messages"
            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
          />
        </div>
        <GreenButton className="flex items-center gap-1.5 whitespace-nowrap">
          <span className="text-base leading-none">+</span> Add Message
        </GreenButton>
      </div>

      {/* Table */}
      <div>
        <div className="grid grid-cols-3 px-2 py-2 text-xs text-gray-500">
          {COLUMNS.map((c) => <span key={c}>{c}</span>)}
        </div>
        <hr className="border-gray-200" />
        {filtered.length === 0 ? (
          <div className="py-10" />
        ) : (
          filtered.map((m) => (
            <div key={m.id} className="grid grid-cols-3 px-2 py-3 text-sm text-gray-800 border-b border-gray-100 hover:bg-gray-50">
              <span>{m.trigger}</span>
              <span>{m.message}</span>
              <span>{m.lastEditedBy}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
