/**
 * Shared micro-components used across all Billing tabs.
 * Keep this file small — only truly reused primitives belong here.
 */

import { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

// ── Green CTA button ──────────────────────────────────────────────────────────
type GreenBtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'solid' | 'outline' };

export function GreenButton({ variant = 'solid', className, children, ...rest }: GreenBtnProps) {
  return (
    <button
      {...rest}
      className={cn(
        'px-4 py-2 text-sm font-semibold rounded transition-colors',
        variant === 'solid'
          ? 'bg-[#1a7a4a] hover:bg-[#166040] text-white'
          : 'border border-gray-400 bg-white hover:bg-gray-50 text-gray-800',
        className
      )}
    >
      {children}
    </button>
  );
}

// ── User avatar (square rounded) ──────────────────────────────────────────────
type AvatarProps = { src?: string | null; name: string; size?: number };

export function UserAvatar({ src, name, size = 48 }: AvatarProps) {
  const initials = name.slice(0, 1).toUpperCase();
  const style = { width: size, height: size };

  return (
    <div
      className="rounded-lg overflow-hidden bg-gray-200 shrink-0 flex items-center justify-center"
      style={style}
    >
      {src ? (
        <img src={src} alt={name} className="w-full h-full object-cover" />
      ) : (
        <span className="text-gray-600 font-bold text-sm">{initials}</span>
      )}
    </div>
  );
}

// ── Section divider ───────────────────────────────────────────────────────────
export function Divider() {
  return <hr className="border-gray-200" />;
}

// ── Form field wrapper ────────────────────────────────────────────────────────
type FieldProps = { label: string; children: React.ReactNode };

export function FormField({ label, children }: FieldProps) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-semibold text-gray-800">{label}</label>
      {children}
    </div>
  );
}

// ── Shared input style ────────────────────────────────────────────────────────
export const inputCls =
  'w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400';
