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

// ── Custom select dropdown ────────────────────────────────────────────────────
// Grouped options, blue highlighted selected row, checkmark, outside-click close.
// Usage: <SelectDropdown groups={...} value={...} onChange={...} />

import { useState, useRef, useEffect } from 'react';

export type SelectOption = { label: string; value: string };
export type SelectGroup  = { groupLabel?: string; options: SelectOption[] };

type SelectDropdownProps = {
  groups: SelectGroup[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

export function SelectDropdown({ groups, value, onChange, className }: SelectDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selectedLabel =
    groups.flatMap((g) => g.options).find((o) => o.value === value)?.label ?? value;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'w-full flex items-center justify-between gap-2 px-3 py-2 text-sm bg-white border rounded transition-colors',
          open ? 'border-blue-400 ring-2 ring-blue-100' : 'border-gray-300 hover:border-gray-400'
        )}
      >
        <span className="truncate text-gray-800">{selectedLabel}</span>
        <span className="text-gray-500 text-xs shrink-0">&#8964;</span>
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-0.5 z-50 min-w-full bg-white border border-gray-200 rounded shadow-lg py-1">
          {groups.map((g, gi) => (
            <div key={gi}>
              {g.groupLabel && (
                <p className="px-4 pt-2 pb-1 text-sm text-gray-400 select-none">{g.groupLabel}</p>
              )}
              {g.options.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => { onChange(opt.value); setOpen(false); }}
                    className={cn(
                      'w-full flex items-center gap-2 px-4 py-2 text-sm text-left transition-colors',
                      isSelected ? 'bg-[#1264a3] text-white' : 'text-gray-800 hover:bg-gray-100'
                    )}
                  >
                    <span className="w-4 shrink-0">{isSelected ? '✓' : ''}</span>
                    {opt.label}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Info row (label | value) ──────────────────────────────────────────────────
// Used by: AboutWorkspacePage overview table, and any key-value display row.

type InfoRowProps = {
  label: string;
  children: React.ReactNode;
};

export function InfoRow({ label, children }: InfoRowProps) {
  return (
    <div className="flex items-start gap-8 py-4 border-b border-gray-200 last:border-0">
      <span className="w-40 shrink-0 text-sm font-bold text-gray-900">{label}</span>
      <span className="text-sm text-gray-800">{children}</span>
    </div>
  );
}

// ── Admin tab shell (connected-box style) ─────────────────────────────────────
// Active tab merges into the content box below via border-b-white trick.
// Used by: AboutWorkspacePage, and any future admin tabbed pages.

type AdminTab = { label: string; value: string };

type AdminTabShellProps = {
  tabs: AdminTab[];
  active: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
};

export function AdminTabShell({ tabs, active, onChange, children }: AdminTabShellProps) {
  return (
    <div>
      <div className="flex">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => onChange(tab.value)}
            title={tab.label}
            className={cn(
              'max-w-[180px] px-4 py-2 text-sm font-medium border -mb-px transition-colors',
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
      <div className="border border-gray-300 rounded-b-lg rounded-tr-lg bg-white p-6">
        {children}
      </div>
    </div>
  );
}

// ── Sort select ───────────────────────────────────────────────────────────────
// Labeled native select with chevron. Used by: AboutAdminsTab, and any sortable list.

const CHEVRON_STYLE: React.CSSProperties = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 8px center',
};

type SortSelectProps = {
  label?: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
};

export function SortSelect({ label = 'Sort by', options, value, onChange }: SortSelectProps) {
  return (
    <div>
      {label && <p className="text-xs text-gray-600 mb-1">{label}</p>}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-800 bg-white appearance-none pr-7 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
        style={CHEVRON_STYLE}
      >
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

// ── Search input (rounded pill style) ────────────────────────────────────────
// Used by: AboutAdminsTab, AutomatedMessagesTab, and any searchable list.

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
};

export function SearchInput({ value, onChange, placeholder = 'Search...', className }: SearchInputProps) {
  return (
    <div className={cn('relative', className)}>
      {/* inline SVG to avoid lucide import in AdminUI */}
      <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          'w-full pl-9 pr-3 py-1.5 border border-gray-300 rounded-full text-sm',
          'focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400'
        )}
      />
    </div>
  );
}

// ── Retention item (left-bordered block) ─────────────────────────────────────
// Used by: AboutRetentionTab. Renders a bold title + body inside a left-bar block.

type RetentionItemProps = { title: string; body: string };

export function RetentionItem({ title, body }: RetentionItemProps) {
  return (
    <div>
      <p className="text-sm font-bold text-gray-900 mb-0.5">{title}</p>
      <p className="text-sm text-gray-700 leading-relaxed">{body}</p>
    </div>
  );
}
