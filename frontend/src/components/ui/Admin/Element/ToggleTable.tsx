"use client";

import { useState } from "react";
import { FiMoreHorizontal } from "react-icons/fi";

type Column = { key: string; title: string };

type ToggleTableProps = {
  data: Record<string, unknown>[];
  leftColumn: { key: string; title: string };
  columns: Column[];
};

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#1a7a4a" />
      <path d="M5.5 10.5l3 3 6-6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function toBoolean(v: unknown): boolean {
  return v === true || v === "true";
}

export function ToggleTable({ data, leftColumn, columns }: ToggleTableProps) {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    data.forEach((row, ri) => {
      columns.forEach((col) => {
        init[`${ri}__${col.key}`] = toBoolean(row[col.key]);
      });
    });
    return init;
  });

  function toggle(ri: number, colKey: string) {
    const k = `${ri}__${colKey}`;
    setChecked((prev) => ({ ...prev, [k]: !prev[k] }));
  }

  const LEFT_W = 340;
  const COL_W = 150;

  return (
    /*
     * Key layout rules:
     * - This wrapper is the ONLY scrollable element (both x and y).
     * - `relative` is required so sticky children resolve against this box.
     * - Height is constrained so the scrollbar lives inside the table, not the page.
     */
    <div
      className="relative overflow-auto border border-gray-200 rounded-sm"
      style={{ maxHeight: "calc(100vh - 210px)" }}
    >
      <table
        className="border-collapse text-sm bg-white"
        style={{ minWidth: LEFT_W + COL_W * columns.length, width: "100%" }}
      >

        {/* ── STICKY HEADER ─────────────────────────────────────────── */}
        <thead>
          <tr style={{ height: 44 }}>

            {/* Corner cell — sticky top + sticky left */}
            <th
              className="bg-white border-b border-r border-gray-200 px-4 text-left text-[12px] font-semibold text-gray-500 uppercase tracking-wide"
              style={{
                position: "sticky",
                top: 0,
                left: 0,
                zIndex: 40,          // highest — above both sticky axes
                minWidth: LEFT_W,
                width: LEFT_W,
              }}
            >
              {leftColumn.title}
            </th>

            {/* Role header cells — sticky top only */}
            {columns.map((col) => (
              <th
                key={col.key}
                className="bg-white border-b border-r border-gray-200 px-2 text-center text-[12px] font-semibold text-gray-700 leading-tight"
                style={{
                  position: "sticky",
                  top: 0,
                  zIndex: 20,
                  minWidth: COL_W,
                  width: COL_W,
                }}
              >
                {col.title}
              </th>
            ))}
          </tr>
        </thead>

        {/* ── BODY ──────────────────────────────────────────────────── */}
        <tbody>
          {data.map((row, ri) => (
            <tr
              key={ri}
              className="group hover:bg-[#f8f8f8]"
              style={{ height: 44 }}
            >

              {/* Sticky left data cell */}
              <td
                className="border-b border-r border-gray-200 px-4 bg-white group-hover:bg-[#f8f8f8]"
                style={{
                  position: "sticky",
                  left: 0,
                  zIndex: 10,
                  minWidth: LEFT_W,
                  width: LEFT_W,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] text-gray-800 leading-snug">
                    {String(row[leftColumn.key] ?? "")}
                  </span>
                  <button
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-gray-600 p-0.5 rounded shrink-0"
                    onClick={(e) => e.stopPropagation()}
                    title="More options"
                  >
                    <FiMoreHorizontal size={15} />
                  </button>
                </div>
              </td>

              {/* Toggle cells */}
              {columns.map((col) => {
                const k = `${ri}__${col.key}`;
                const on = checked[k] ?? false;
                return (
                  <td
                    key={col.key}
                    className="border-b border-r border-gray-200 text-center align-middle cursor-pointer select-none"
                    style={{ minWidth: COL_W, width: COL_W }}
                    onClick={() => toggle(ri, col.key)}
                  >
                    <div className="flex items-center justify-center h-full">
                      {on ? <CheckIcon /> : <span className="w-5 h-5 inline-block" />}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
