// components/Layout/templates/TeamSupport/index.tsx
'use client';

import React from 'react';

export default function TeamSupport() {
  return (
    <div className="flex-1 overflow-y-auto p-5">
      <h2 className="text-2xl font-bold text-[#1d1c1d] mb-2">Shared resources</h2>
      <p className="text-gray-500 text-sm mb-6">
        Add a few words to describe the resources your team can find in this canvas.
      </p>

      <div className="border rounded-md overflow-hidden">
        <div className="bg-[#f8f8f8] px-4 py-3 border-b">
          <span className="font-medium text-gray-700">Canvas</span>
        </div>
        <div className="p-4">
          <p className="text-gray-700">
            🎉 Hey everyone! When someone new joins the team, let's use this canvas to make sure 
            they have everything they need in their first few weeks on the job.
          </p>
        </div>
      </div>
    </div>
  );
}