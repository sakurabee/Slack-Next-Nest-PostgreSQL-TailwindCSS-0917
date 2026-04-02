'use client';

import { ChevronRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FeatureItemProps {
  title: string;
  description: string;
  isExpanded: boolean;
  onToggle: () => void;
  hasCheckmark?: boolean;
  isPremium?: boolean;
  checked: boolean;
}

export default function FeatureItem({
  title,
  description,
  isExpanded,
  onToggle,
  checked,
  hasCheckmark = false,
  isPremium = false,
}: FeatureItemProps) 
  
{
  return (
    <div className="py-4 bg-[#1a1d21] first:pt-0 last:border-0 ">
      <button
        onClick={onToggle}
        className="flex pt-[15px] pb-[15px] w-full items-center border-[#eaeaea] gap-3 text-left transition-colors hover:text-gray-300 border-r-0 border-t-0 border-l-0 border-b-[1px] bg-[#1a1d21]"
      >
        <div className="mt-0.5 flex-shrink-0 mr-[15px]">
          <span className={`feature-icon ${checked ? "checked" : ""}`}>
            {checked ? "✓" : "▶"}
          </span>

        </div>
        <div className="flex-1 space-y-2">
          <h3
            className={cn(
              'text-[white] bg-[#1a1d21] font-medium',
              isPremium && 'bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent'
            )}
          >
            {title}
          </h3>
          {isExpanded && (
            <p className="text-sm leading-relaxed text-[white]">
              {description}
            </p>
          )}
        </div>
      </button>
    </div>
  );
}
