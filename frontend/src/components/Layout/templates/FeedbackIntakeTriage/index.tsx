// components/Layout/templates/FeedbackIntakeTriage/index.tsx
'use client';

import React from 'react';

interface Feedback {
  id: string;
  text: string;
  details: string;
  type: string;
  severity: string;
}

const DEFAULT_FEEDBACKS: Feedback[] = [
  { id: '1', text: "Button is confusing", details: "The button says 'Confirm an...", type: "💬 Pain point", severity: "Low" },
  { id: '2', text: "Colors are too similar", details: "The orange and yellow statu...", type: "🟢 Design note", severity: "Low" },
  { id: '3', text: "Love the new update!", details: "It's made it so much easier f...", type: "💬 Praise", severity: "Low" },
  { id: '4', text: "Link sharing doesn't work", details: "Link leads to 404 error when...", type: "🔥 Bug", severity: "High" },
  { id: '5', text: "I use this every day!", details: "Can't wait for us to release t...", type: "💬 Praise", severity: "Low" },
];

export default function FeedbackIntakeTriage() {
  return (
    <div className="flex-1 overflow-y-auto p-5">
      <h2 className="text-xl font-bold text-[#1d1c1d] mb-4">Feedback tracker</h2>
      
      <div className="border rounded-md overflow-hidden">
        <div className="grid grid-cols-12 bg-gray-50 text-xs font-medium text-gray-500 p-3 border-b">
          <div className="col-span-3">Feedback</div>
          <div className="col-span-4">Details</div>
          <div className="col-span-3">Type</div>
          <div className="col-span-2">Severity</div>
        </div>
        {DEFAULT_FEEDBACKS.map((fb) => (
          <div key={fb.id} className="grid grid-cols-12 p-3 text-sm border-b hover:bg-gray-50 transition">
            <div className="col-span-3 font-medium">{fb.text}</div>
            <div className="col-span-4 text-gray-500 truncate">{fb.details}</div>
            <div className="col-span-3">{fb.type}</div>
            <div className="col-span-2">
              <span className={fb.severity === "High" ? "text-red-600 font-medium" : "text-gray-500"}>
                {fb.severity}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}