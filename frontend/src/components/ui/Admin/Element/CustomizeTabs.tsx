'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { CustomizeTab } from '../../../../types/customizeTypes';

type Tab = { label: string; value: CustomizeTab };

type Props = {
  tabs: Tab[];
  active: CustomizeTab;
  onChange: (value: CustomizeTab) => void;
  children: ReactNode;
};

export function CustomizeTabs({ tabs, active, onChange, children }: Props) {
  return (
    <div>
      {/* Tab bar — active tab merges into the content box below */}
      <div className="flex">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => onChange(tab.value)}
            title={tab.label}
            className={cn(
              'max-w-[150px] px-4 py-2 text-sm font-medium border -mb-px transition-colors',
              'relative z-10 overflow-hidden text-ellipsis whitespace-nowrap',
              active === tab.value
                ? 'border-gray-300 border-b-white bg-white text-gray-900 font-semibold rounded-t'
                : 'border-transparent bg-transparent text-blue-600 hover:text-blue-700'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {/* Content box */}
      <div className="border border-gray-300 rounded-b-lg rounded-tr-lg bg-white p-6">
        {children}
      </div>
    </div>
  );
}
