'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Tab = {
  label: string;
  value: string;
};

type Props = {
  tabs: Tab[];
  active: string;
  onChange: (value: string) => void;
  children: ReactNode;
};

export function CustomizeTabs({ tabs, active, onChange, children }: Props) {
  return (
    <div>
      {/* Tab bar — sits on top, active tab merges into the box below */}
      <div className="flex border-b-0">
        {tabs.map((tab) => {
          const isActive = active === tab.value;
          return (
            <button
              key={tab.value}
              onClick={() => onChange(tab.value)}
              className={cn(
                'px-4 py-2 text-sm font-medium border transition-colors whitespace-nowrap -mb-px relative z-10',
                isActive
                  ? 'border-gray-300 border-b-white bg-white text-gray-900 font-semibold rounded-t'
                  : 'border-transparent bg-transparent text-blue-600 hover:text-blue-700'
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {/* Content box */}
      <div className="border border-gray-300 rounded-b-lg rounded-tr-lg bg-white p-6">
        {children}
      </div>
    </div>
  );
}
