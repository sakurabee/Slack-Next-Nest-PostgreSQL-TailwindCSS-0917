'use client';

import { useState } from 'react';
import { GreenButton, NativeSelect, Checkbox, RadioOption } from '@/components/ui/Admin/Element/AdminUI';
import { inputCls } from '@/components/ui/Admin/Element/AdminUI';
import { SettingItemType } from '../../../../types/settingsTypes';

type Props = { item: SettingItemType };

export default function SettingItem({ item }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="px-6 py-4">
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900 leading-snug">{item.title}</p>
          <p className="text-sm text-gray-500 mt-0.5 leading-relaxed">{item.desc}</p>
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="shrink-0 mt-0.5 px-3 py-1 border border-gray-300 text-xs text-gray-600 rounded hover:bg-gray-50 transition-colors whitespace-nowrap"
        >
          {open ? 'Close' : 'Expand'}
        </button>
      </div>

      {open && (
        <div className="mt-3 space-y-2">
          {item.type === 'checkbox' && (
            <Checkbox
              checked={false}
              onChange={() => {}}
              label={item.options[0].label}
            />
          )}

          {item.type === 'radio' && (
            <div className="space-y-2">
              {item.options.map((opt) => (
                <RadioOption
                  key={opt.value}
                  name={item.id}
                  value={opt.value}
                  checked={false}
                  onChange={() => {}}
                  label={opt.label}
                />
              ))}
            </div>
          )}

          {item.type === 'input' && (
            <input
              type="text"
              placeholder={item.placeholder}
              className={`${inputCls} max-w-sm`}
            />
          )}

          {item.type === 'select' && (
            <NativeSelect
              options={item.options.map((o) => ({ label: o.value, value: o.value }))}
              className="max-w-sm"
            />
          )}

          <GreenButton className="mt-1">Save</GreenButton>
        </div>
      )}
    </div>
  );
}
