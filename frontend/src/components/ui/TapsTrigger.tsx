// components/ui/TapsTrigger.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface TapsTriggerProps {
  value: string;
  activeValue?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
  disabled?: boolean;
}

export function TapsTrigger({ value, activeValue, onValueChange, children, disabled = false }: TapsTriggerProps) {
  const isActive = activeValue === value;
  
  return (
    <button
      onClick={() => !disabled && onValueChange?.(value)}
      disabled={disabled}
      className={`pb-2.5 pt-2 relative text-[13px] font-medium transition ${
        isActive ? "text-[#1d1c1d]" : "text-gray-500 hover:text-gray-700"
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {children}
      {isActive && (
        <motion.div
          layoutId="tabUnderline"
          className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1264a3] rounded-full"
        />
      )}
    </button>
  );
}