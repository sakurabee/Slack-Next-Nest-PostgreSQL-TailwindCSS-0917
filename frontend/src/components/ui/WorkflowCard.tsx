// components/ui/WorkflowCard.tsx
'use client';

import Image from 'next/image';
import React from 'react';
import { FiChevronRight, FiPlay, FiPause } from 'react-icons/fi';

interface WorkflowCardProps {
  title: string;
  desc: string;
  icon: string;
  isActive?: boolean;
  onToggle?: () => void;
  onClick?: () => void;
}

export default function WorkflowCard({ title, desc, icon, isActive = true, onToggle, onClick }: WorkflowCardProps) {
  return (
    <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-md hover:shadow-sm cursor-pointer group transition">
      <div className="w-10 h-10 rounded-md bg-gray-100 flex items-center justify-center text-lg">
        {icon.startsWith("/") ? (
          <Image
            src={icon}
            alt={title}
            width={32}
            height={32}
            className="rounded-[7px] object-contain"
          />
        ) : (
          <span>{icon}</span>
        )}
      </div>
      <div className="flex-1" onClick={onClick}>
        <div className="font-medium text-gray-800 text-sm">{title}</div>
        <div className="text-xs text-gray-500">{desc}</div>
      </div>
      <div className="flex items-center gap-2">
        {onToggle && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            className={`p-1 rounded-md transition ${isActive ? 'text-green-600 hover:bg-green-50' : 'text-gray-400 hover:bg-gray-100'}`}
          >
            {isActive ? <FiPlay className="w-3 h-3" /> : <FiPause className="w-3 h-3" />}
          </button>
        )}
      </div>
    </div>
  );
}