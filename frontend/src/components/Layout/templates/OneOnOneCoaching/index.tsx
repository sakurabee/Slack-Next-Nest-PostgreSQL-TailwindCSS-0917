// components/Layout/templates/OneOnOneCoaching/index.tsx
'use client';

import React from 'react';

export default function OneOnOneCoaching() {
  return (
    <div className="flex-1 overflow-y-auto p-5">
      <h2 className="text-xl font-bold text-[#1d1c1d] mb-2">Objective key results (OKRs)</h2>
      <p className="text-gray-500 text-sm mb-4">
        OKR stands for objectives and key results. Your Objective is the destination you want to reach by the end 
        of the quarter. And your Key Results are outcomes (not tasks!) you need to achieve to reach your destination.{" "}
        <a href="#" className="text-[#1264a3] hover:underline">Read more about it here!</a>
      </p>

      <div className="border rounded-md bg-gray-50 p-4 mt-4">
        <h3 className="font-semibold text-gray-800 mb-1">Fiscal Year 2023, Quarter 4</h3>
        <p className="text-gray-600 text-sm">
          Reach your most important business goals with Objectives and Key Results.
        </p>
      </div>

      <div className="mt-6 space-y-3">
        <div className="border rounded-md p-3">
          <h4 className="font-medium text-gray-800 mb-2">Objective: Improve team productivity</h4>
          <ul className="space-y-1 text-sm text-gray-600">
            <li>• KR1: Reduce response time by 40%</li>
            <li>• KR2: Increase code review completion by 50%</li>
            <li>• KR3: Automate 3 manual processes</li>
          </ul>
        </div>
      </div>
    </div>
  );
}