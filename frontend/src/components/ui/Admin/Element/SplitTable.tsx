"use client";

import { FiMoreHorizontal } from "react-icons/fi";

type Column<T> = {
  key: string;
  title: string;
  render?: (row: T) => React.ReactNode;
};

type SplitTableProps<T> = {
  data: T[];
  leftColumn: Column<T>;
  columns: Column<T>[];
};

export function SplitTable<T>({
  data,
  leftColumn,
  columns,
}: SplitTableProps<T>) {
  return (
    <div className="flex w-full bg-[#f8f8f8]">

      {/* LEFT TABLE */}
      <div className="min-w-[350px] bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="h-6.5 border-r border-gray-200">
              <th className="px-3 py-2 text-xs text-left text-blue-900 border-b border-gray-200">
                {leftColumn.title}
              </th>
            </tr>
          </thead>

          <tbody>
            {data.map((row, i) => (
              <tr key={i} className="h-[45px] border-r border-gray-200 hover:bg-gray-50">
                <td className="px-3 py-2 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {!leftColumn.render && (
                        <div className="w-6 h-6 rounded-md bg-[#4a154b]" />
                      )}
                      <span className="font-medium">
                        {leftColumn.render
                          ? leftColumn.render(row)
                          : (row as any)[leftColumn.key]}
                      </span>
                    </div>
                    <FiMoreHorizontal className="cursor-pointer" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* RIGHT TABLE */}
      <div className="h-[810px] overflow-x-auto scrollbar w-full bg-white">
        <table className="min-w-[1400px] text-sm">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="h-[26px] px-3 py-2 text-xs text-left border-b border-gray-200"
                >
                  {col.title}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map((row, i) => (
              <tr key={i} className="h-[45px] hover:bg-gray-50">
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className="px-3 py-2 border-b border-gray-200"
                  >
                    {col.render
                      ? col.render(row)
                      : (row as any)[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---- Usage Sample ---

// const users = [
//   {
//     id: "U123",
//     name: "John",
//     email: "john@gmail.com",
//     role: "Admin",
//     status: "Active",
//     auth: "Google",
//     joined: "2024-01-01",
//   },
// ];
// <SplitTable
//   data={users}
//   leftColumn={{
//     key: "name",
//     title: "Full name",
//   }}
//   columns={[
//     { key: "id", title: "Member ID" },
//     { key: "email", title: "Email" },
//     { key: "role", title: "Role" },
//     { key: "status", title: "Status" },
//     { key: "auth", title: "Auth" },
//     { key: "joined", title: "Joined" },
//   ]}
// />