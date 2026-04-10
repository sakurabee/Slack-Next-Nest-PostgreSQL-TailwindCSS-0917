'use client';

import { useState } from 'react';
import { Calendar } from 'lucide-react';
import { NativeSelect, EmptyState } from './AdminUI';
import { PAGE_SIZE_OPTIONS } from '../../../../temp/billing.constants';
import type { HistoryRow } from '../../../../types/billing.types';

const COLUMNS = ['Date', 'Item', 'Charges', 'Status'] as const;
const COL_GRID = 'grid grid-cols-[160px_1fr_140px_120px]';
const EMPTY: HistoryRow[] = [];

export function BillingHistoryTab() {
  const [rows] = useState<HistoryRow[]>(EMPTY);
  const [pageSize, setPageSize] = useState(10);

  return (
    <div className="flex flex-col min-h-[520px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-gray-900">Billing History</h2>
        <div className="flex items-center gap-2 border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-400 bg-white w-56">
          <Calendar size={14} className="shrink-0" />
          <span>Start Date to End Date</span>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 flex flex-col">
        <div className={`${COL_GRID} text-xs text-gray-500 px-1 pb-1`}>
          {COLUMNS.map((c) => <span key={c}>{c}</span>)}
        </div>
        <hr className="border-gray-300" />

        {rows.length === 0 ? (
          <EmptyState message="No billing history found" className="flex-1 py-32" />
        ) : (
          rows.map((r, i) => (
            <div key={i} className={`${COL_GRID} text-sm text-gray-800 px-1 py-3 border-b border-gray-100 hover:bg-gray-50`}>
              <span>{r.date}</span>
              <span>{r.item}</span>
              <span>{r.charges}</span>
              <span>{r.status}</span>
            </div>
          ))
        )}
      </div>

      {/* Pagination footer */}
      <div className="mt-auto border-t border-gray-200 bg-gray-50 px-3 py-2 flex items-center gap-2 rounded-b">
        <NativeSelect
          options={PAGE_SIZE_OPTIONS.map(String)}
          value={String(pageSize)}
          onChange={(e) => setPageSize(Number(e.target.value))}
          className="px-2 py-1"
        />
        <span className="text-sm text-gray-600">per page</span>
      </div>
    </div>
  );
}
