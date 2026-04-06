// components/ui/Taps.tsx
'use client';

import React from 'react';

interface TapsProps {
  value: string;
  onValueChange: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}

export function Taps({ value, onValueChange, children, className = '' }: TapsProps) {
  return (
    <div className={`flex gap-6 px-5 border-b border-gray-200 text-sm ${className}`}>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as React.ReactElement<any>, { 
            activeValue: value, 
            onValueChange 
          });
        }
        return child;
      })}
    </div>
  );
}