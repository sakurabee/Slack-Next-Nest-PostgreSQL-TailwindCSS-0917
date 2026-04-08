// components/Layout/templates/SalesDealTracking/index.tsx
'use client';

import React from 'react';

interface Deal {
  id: string;
  name: string;
  value: string;
  priority: number;
  stage: string;
  owner?: string;
}

const DEFAULT_DEALS: Deal[] = [
  { id: '1', name: "Tech Innovators", value: "$5,000", priority: 3, stage: "Evaluating", owner: "@sarah" },
  { id: '2', name: "Modern Solutions", value: "$6,000", priority: 2, stage: "Evaluating", owner: "@mike" },
  { id: '3', name: "Digital Ventures", value: "$8,000", priority: 2, stage: "Evaluating", owner: "@alex" },
];

export default function SalesDealTracking() {
  const getPriorityDots = (priority: number) => {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3].map((s) => (
          <span key={s} className={s <= priority ? "text-green-500" : "text-gray-300"}>●</span>
        ))}
      </div>
    );
  };

  return (
    <div className="flex-1 overflow-y-auto p-5">
      <div className="mb-4">
        <div className="bg-gray-100 inline-block rounded-md px-3 py-1 text-sm">
          <span className="font-semibold">Evaluating</span> <span className="text-gray-600">3 items</span>
        </div>
      </div>

      <h2 className="text-xl font-bold text-[#1d1c1d] mb-4">Deal Tracker</h2>

      <div className="border rounded-md overflow-hidden">
        <div className="grid grid-cols-12 bg-gray-50 text-xs font-medium text-gray-500 p-3 border-b">
          <div className="col-span-4">Deal</div>
          <div className="col-span-3">Deal value</div>
          <div className="col-span-2">Priority</div>
          <div className="col-span-2">Owner</div>
          <div className="col-span-1">Stage</div>
        </div>
        {DEFAULT_DEALS.map((deal) => (
          <div key={deal.id} className="grid grid-cols-12 p-3 text-sm border-b hover:bg-gray-50 transition">
            <div className="col-span-4 font-medium">{deal.name}</div>
            <div className="col-span-3">{deal.value}</div>
            <div className="col-span-2">{getPriorityDots(deal.priority)}</div>
            <div className="col-span-2 text-gray-600">{deal.owner}</div>
            <div className="col-span-1">
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs">
                {deal.stage}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}