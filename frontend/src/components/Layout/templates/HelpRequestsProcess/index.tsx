// components/Layout/templates/HelpRequestsProcess/index.tsx
'use client';

import React from 'react';
import StatusBadge from '@/components/ui/StatusBadge';

interface HelpRequest {
  id: string;
  title: string;
  priority: string;
  priorityColor: string;
  submittedBy: string;
  date: string;
  details: string;
  status: string;
}

const DEFAULT_HELP_REQUESTS: HelpRequest[] = [
  {
    id: '1',
    title: "Teleporter only works halfway",
    priority: "High",
    priorityColor: "text-red-600",
    submittedBy: "[Redacted]",
    date: "2 years ago",
    details: "Person leaves ship but never arrives at destination",
    status: "Open"
  },
  {
    id: '2',
    title: "Deck 6 airlock randomly opens",
    priority: "Medium",
    priorityColor: "text-orange-500",
    submittedBy: "[Redacted]",
    date: "2 years ago",
    details: "Happens a couple times an hour",
    status: "In Progress"
  },
];

export default function HelpRequestsProcess() {
  const stats = {
    new: 1,
    notStarted: 1,
    inProgress: 1,
    closed: 0
  };

  return (
    <div className="flex-1 overflow-y-auto p-5">
      <div className="flex gap-4 mb-6">
        <div className="bg-blue-50 rounded-md px-3 py-1.5 text-sm">
          <span className="font-semibold">New</span> <span className="text-blue-600">{stats.new} item</span>
        </div>
        <div className="bg-gray-100 rounded-md px-3 py-1.5 text-sm">
          <span className="font-semibold">Not started</span> <span className="text-gray-600">{stats.notStarted} item</span>
        </div>
        <div className="bg-yellow-50 rounded-md px-3 py-1.5 text-sm">
          <span className="font-semibold">In progress</span> <span className="text-yellow-600">{stats.inProgress} item</span>
        </div>
      </div>

      <div className="space-y-4">
        {DEFAULT_HELP_REQUESTS.map((request) => (
          <HelpRequestCard key={request.id} {...request} />
        ))}
      </div>
    </div>
  );
}

function HelpRequestCard({ title, priority, priorityColor, submittedBy, date, details, status }: HelpRequest) {
  return (
    <div className="border rounded-md p-4 hover:shadow-sm transition">
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-3">
          <h3 className="font-semibold text-gray-800">{title}</h3>
          <StatusBadge status={status} size="sm" />
        </div>
        <span className={`text-sm font-medium ${priorityColor}`}>{priority}</span>
      </div>
      <div className="text-xs text-gray-400 mb-2">
        Submitted by: {submittedBy} • Date submitted: {date}
      </div>
      <p className="text-sm text-gray-600">{details}</p>
    </div>
  );
}