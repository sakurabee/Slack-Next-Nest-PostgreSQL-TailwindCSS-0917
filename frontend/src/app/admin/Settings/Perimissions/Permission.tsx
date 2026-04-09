import { useState } from 'react';
import { SettingItemType } from './types';

type Props = {
  item: SettingItemType;
};

export default function SettingItem({ item }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="px-5 py-5 border-b">
      <div className="flex justify-between gap-6">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900">
            {item.title}
          </p>
          <p className="text-sm text-gray-500">{item.desc}</p>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="px-3 py-1.5 border text-sm rounded-md"
        >
          {open ? 'Collapse' : 'Expand'}
        </button>
      </div>

      {open && (
        <div className="mt-4">
          {item.type === 'checkbox' && (
            <label className="flex gap-2">
              <input type="checkbox" />
              {item.options[0].label}
            </label>
          )}

          {item.type === 'radio' && (
            <div className="space-y-2">
              {item.options.map((opt) => (
                <label key={opt.value} className="flex gap-2">
                  <input type="radio" name={item.id} />
                  {opt.label}
                </label>
              ))}
            </div>
          )}

          {item.type === 'input' && (
            <input
              type="text"
              placeholder={item.placeholder}
              className="border px-2 py-1 rounded w-full"
            />
          )}
          
        </div>
      )}
    </div>
  );
}