/**
 * AdminUI — shared primitive library for all Admin Settings pages.
 *
 * Rules:
 * - Every primitive used in 2+ places MUST live here.
 * - No feature-specific logic — only generic, reusable UI.
 * - Import from here; never duplicate inline.
 */

'use client';

import { useState, useRef, useEffect, ButtonHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

// ─────────────────────────────────────────────────────────────────────────────
// BUTTONS
// ─────────────────────────────────────────────────────────────────────────────

/** Primary green action button. variant="outline" for secondary actions. */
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

/** Neutral gray save/action button. */
type GrayBtnProps = ButtonHTMLAttributes<HTMLButtonElement>;
export function GrayButton({ className, children, ...rest }: GrayBtnProps) {
  return (
    <button
      {...rest}
      className={cn(
        'px-4 py-2 text-sm font-medium rounded border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 transition-colors',
        className
      )}
    >
      {children}
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// INPUTS
// ─────────────────────────────────────────────────────────────────────────────

/** Shared text input class — apply directly or use TextInput component. */
export const inputCls =
  'w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400';

/** Rounded pill search input with inline magnifier icon. */
type SearchInputProps = { value: string; onChange: (v: string) => void; placeholder?: string; className?: string };
export function SearchInput({ value, onChange, placeholder = 'Search...', className }: SearchInputProps) {
  return (
    <div className={cn('relative', className)}>
      <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn('w-full pl-9 pr-3 py-1.5 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400')}
      />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SELECTS
// ─────────────────────────────────────────────────────────────────────────────

const CHEVRON_STYLE: React.CSSProperties = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 8px center',
};

/** Native select with chevron. For simple option lists. */
type NativeSelectProps = SelectHTMLAttributes<HTMLSelectElement> & { options: readonly string[] | readonly { label: string; value: string }[] };
export function NativeSelect({ options, className, style, ...rest }: NativeSelectProps) {
  return (
    <select
      {...rest}
      className={cn('border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-800 bg-white appearance-none pr-7 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400', className)}
      style={{ ...CHEVRON_STYLE, ...style }}
    >
      {options.map((o) => {
        const val = typeof o === 'string' ? o : o.value;
        const lbl = typeof o === 'string' ? o : o.label;
        return <option key={val} value={val}>{lbl}</option>;
      })}
    </select>
  );
}

/** Labeled sort select. */
type SortSelectProps = { label?: string; options: readonly string[]; value: string; onChange: (v: string) => void };
export function SortSelect({ label = 'Sort by', options, value, onChange }: SortSelectProps) {
  return (
    <div>
      {label && <p className="text-xs text-gray-600 mb-1">{label}</p>}
      <NativeSelect options={options} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

/** Custom grouped dropdown with blue highlight + checkmark. */
export type SelectOption = { label: string; value: string };
export type SelectGroup  = { groupLabel?: string; options: SelectOption[] };
type SelectDropdownProps = { groups: SelectGroup[]; value: string; onChange: (v: string) => void; className?: string };
export function SelectDropdown({ groups, value, onChange, className }: SelectDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selectedLabel = groups.flatMap((g) => g.options).find((o) => o.value === value)?.label ?? value;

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
        className={cn('w-full flex items-center justify-between gap-2 px-3 py-2 text-sm bg-white border rounded transition-colors',
          open ? 'border-blue-400 ring-2 ring-blue-100' : 'border-gray-300 hover:border-gray-400')}
      >
        <span className="truncate text-gray-800">{selectedLabel}</span>
        <span className="text-gray-500 text-xs shrink-0">&#8964;</span>
      </button>
      {open && (
        <div className="absolute left-0 top-full mt-0.5 z-50 min-w-full bg-white border border-gray-200 rounded shadow-lg py-1">
          {groups.map((g, gi) => (
            <div key={gi}>
              {g.groupLabel && <p className="px-4 pt-2 pb-1 text-sm text-gray-400 select-none">{g.groupLabel}</p>}
              {g.options.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <button key={opt.value} type="button"
                    onClick={() => { onChange(opt.value); setOpen(false); }}
                    className={cn('w-full flex items-center gap-2 px-4 py-2 text-sm text-left transition-colors',
                      isSelected ? 'bg-[#1264a3] text-white' : 'text-gray-800 hover:bg-gray-100')}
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

// ─────────────────────────────────────────────────────────────────────────────
// FORM CONTROLS
// ─────────────────────────────────────────────────────────────────────────────

/** Label + children wrapper for form fields. */
type FormFieldProps = { label: string; children: ReactNode };
export function FormField({ label, children }: FormFieldProps) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-semibold text-gray-800">{label}</label>
      {children}
    </div>
  );
}

/** Checkbox with label and optional description. */
type CheckboxProps = { checked: boolean; onChange: (v: boolean) => void; label: string; description?: string; accentColor?: string };
export function Checkbox({ checked, onChange, label, description, accentColor = 'accent-[#1a7a4a]' }: CheckboxProps) {
  return (
    <label className="flex items-start gap-2 cursor-pointer">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)}
        className={cn('w-4 h-4 mt-0.5 shrink-0', accentColor)} />
      <div>
        <p className="text-sm text-gray-800">{label}</p>
        {description && <p className="text-xs text-gray-500 leading-relaxed">{description}</p>}
      </div>
    </label>
  );
}

/** Radio option. Group by sharing the same `name` prop. */
type RadioOptionProps = { name: string; value: string; checked: boolean; onChange: () => void; label: string };
export function RadioOption({ name, value, checked, onChange, label }: RadioOptionProps) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange}
        className="accent-blue-600 w-4 h-4" />
      <span className="text-sm text-gray-800">{label}</span>
    </label>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// LAYOUT
// ─────────────────────────────────────────────────────────────────────────────

/** Horizontal rule divider. */
export function Divider() {
  return <hr className="border-gray-200" />;
}

/** Key-value info row with bottom border. */
type InfoRowProps = { label: string; children: ReactNode };
export function InfoRow({ label, children }: InfoRowProps) {
  return (
    <div className="flex items-start gap-8 py-4 border-b border-gray-200 last:border-0">
      <span className="w-40 shrink-0 text-sm font-bold text-gray-900">{label}</span>
      <span className="text-sm text-gray-800">{children}</span>
    </div>
  );
}

/** Left-bordered retention/info block with bold title + body. */
type RetentionItemProps = { title: string; body: string };
export function RetentionItem({ title, body }: RetentionItemProps) {
  return (
    <div>
      <p className="text-sm font-bold text-gray-900 mb-0.5">{title}</p>
      <p className="text-sm text-gray-700 leading-relaxed">{body}</p>
    </div>
  );
}

/** Empty state message for tables/lists. */
type EmptyStateProps = { message: string; className?: string };
export function EmptyState({ message, className }: EmptyStateProps) {
  return (
    <div className={cn('py-16 text-center text-sm text-gray-500', className)}>{message}</div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// AVATAR
// ─────────────────────────────────────────────────────────────────────────────

/** Square rounded avatar with image or initials fallback. */
type AvatarProps = { src?: string | null; name: string; size?: number };
export function UserAvatar({ src, name, size = 48 }: AvatarProps) {
  const initials = name.slice(0, 1).toUpperCase();
  return (
    <div className="rounded-lg overflow-hidden bg-gray-200 shrink-0 flex items-center justify-center"
      style={{ width: size, height: size }}>
      {src
        ? <img src={src} alt={name} className="w-full h-full object-cover" />
        : <span className="text-gray-600 font-bold text-sm">{initials}</span>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// TAB SHELL
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Generic connected-box tab shell.
 * Active tab merges into the content box via border-b-white.
 * Used by: About, Billing, Customize, Settings pages.
 */
type AdminTabItem = { label: string; value: string };
type AdminTabShellProps = { tabs: AdminTabItem[]; active: string; onChange: (v: string) => void; children: ReactNode; maxTabWidth?: string; contentPadding?: string };
export function AdminTabShell({ tabs, active, onChange, children, maxTabWidth = 'max-w-[180px]', contentPadding = 'p-6' }: AdminTabShellProps) {
  return (
    <div>
      <div className="flex">
        {tabs.map((tab) => (
          <button key={tab.value} onClick={() => onChange(tab.value)} title={tab.label}
            className={cn(
              maxTabWidth, 'px-4 py-3 text-sm font-medium border -mb-px transition-colors',
              'relative z-10 overflow-hidden text-ellipsis whitespace-nowrap',
              active === tab.value
                ? 'border-gray-300 border-b-white bg-white text-gray-900 font-semibold rounded-t'
                : 'border-transparent bg-transparent text-[#1264a3]  font-semibold hover:text-[#1264a3]'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className={cn('border border-gray-300 rounded-b-lg rounded-tr-lg bg-white', contentPadding)}>
        {children}
      </div>
    </div>
  );
}

// ── Info banner (blue info box with link) ────────────────────────────────────
// Used by: PermissionsAuthenticationTab

type InfoBannerProps = { text: string; linkText: string; linkHref: string };
export function InfoBanner({ text, linkText, linkHref }: InfoBannerProps) {
  return (
    <div className="px-6 py-4">
      <div className="flex items-start gap-3 bg-blue-50 border border-blue-200 rounded-md px-4 py-3 text-sm text-gray-800">
        <span className="text-blue-500 mt-0.5">ℹ️</span>
        <p>
          {text}{' '}
          <a href={linkHref} className="text-blue-600 hover:underline font-medium">{linkText}</a>
        </p>
      </div>
    </div>
  );
}
