// components/Layout/templates/NewHireOnboarding/index.tsx
'use client';

import React from 'react';
import { FiCheck, FiCircle } from 'react-icons/fi';

interface OnboardingTask {
  id: string;
  task: string;
  status: string;
  category: string;
  owner: string;
}

const DEFAULT_TASKS: OnboardingTask[] = [
  { id: '1', task: "Setup coffee 1:1s", status: "pending", category: "Intro meetings", owner: "🏠" },
  { id: '2', task: "Confirm preferred monitor", status: "done", category: "IT setup", owner: "🏠" },
  { id: '3', task: "Take a badge photo", status: "pending", category: "Office setup", owner: "🏠" },
  { id: '4', task: "Review remote work policy guide", status: "pending", category: "Paperwork", owner: "🏠" },
  { id: '5', task: "Sign policy agreements", status: "pending", category: "Paperwork", owner: "🏠" },
];

export default function NewHireOnboarding() {
  return (
    <div className="flex-1 overflow-y-auto p-5">
      <h2 className="text-xl font-bold text-[#1d1c1d] mb-4">First week to-dos</h2>
      
      <div className="border rounded-md overflow-hidden">
        <div className="grid grid-cols-12 bg-gray-50 text-xs font-medium text-gray-500 p-3 border-b">
          <div className="col-span-5">Task</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-3">Category</div>
          <div className="col-span-2">Owner</div>
        </div>
        {DEFAULT_TASKS.map((task) => (
          <div key={task.id} className="grid grid-cols-12 p-3 text-sm border-b hover:bg-gray-50 transition">
            <div className="col-span-5">{task.task}</div>
            <div className="col-span-2">
              {task.status === "done" ? (
                <span className="text-green-600 flex items-center gap-1">
                  <FiCheck className="w-3 h-3" /> Done
                </span>
              ) : (
                <span className="text-gray-400 flex items-center gap-1">
                  <FiCircle className="w-3 h-3" /> Not started
                </span>
              )}
            </div>
            <div className="col-span-3 text-gray-600">{task.category}</div>
            <div className="col-span-2">{task.owner}</div>
          </div>
        ))}
      </div>
    </div>
  );
}