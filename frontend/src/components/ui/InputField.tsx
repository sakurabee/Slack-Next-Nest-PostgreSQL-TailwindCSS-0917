'use client';

import React from 'react';

interface InputFieldProps {
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  autoFocus?: boolean;
  className?: string;
}

export default function InputField({
  type = 'text',
  placeholder,
  value,
  onChange,
  autoFocus,
  className = '',
}: InputFieldProps) {
  return (
    
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoFocus={autoFocus}
        className={`
           p-3 rounded-xl border border-solid border-[#b4b4b5]
          focus:outline-4 focus:border-[#1264a3] focus:outline-[#b7d0e3]
          ${className}
        `}
      />
    
  );
}
