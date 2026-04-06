// components/ui/StatusBadge.tsx
'use client';

import React from 'react';

interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const styles: Record<string, string> = {
    "Not started": "bg-gray-100 text-gray-700",
    "In progress": "bg-blue-100 text-blue-700",
    "Blocked": "bg-red-100 text-red-700",
    "Done": "bg-green-100 text-green-700",
    "Open": "bg-yellow-100 text-yellow-700",
    "Closed": "bg-gray-100 text-gray-700",
  };
  
  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-sm",
    lg: "px-3 py-1.5 text-base",
  };
  
  return (
    <span className={`rounded-full ${sizeClasses[size]} ${styles[status] || styles["Not started"]}`}>
      {status}
    </span>
  );
}