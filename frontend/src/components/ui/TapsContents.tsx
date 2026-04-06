// components/ui/TapsContent.tsx
'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface TapsContentProps {
  value: string;
  activeValue?: string;
  children: React.ReactNode;
}

export function TapsContent({ value, activeValue, children }: TapsContentProps) {
  if (value !== activeValue) return null;
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={value}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.2 }}
        className="flex-1 overflow-y-auto"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}