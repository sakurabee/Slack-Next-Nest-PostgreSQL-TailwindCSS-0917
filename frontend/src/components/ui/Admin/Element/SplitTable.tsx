"use client";

import { FiMoreHorizontal } from "react-icons/fi";
import '@/app/globals.css'

export type TableData = {
  left: {
    id?: string;
    name?: string;
  }[];
  right: {
    id?: string;
    email?: string;
    role?: string;
    status?: string;
    auth?: string;
    joined?: string;
  }[];
};

export function SplitTable({ data }: { data: TableData }) {
  return (
    <div className="flex w-full bg-[#f8f8f8]">

      {/* LEFT TABLE */}
      <div className="min-w-[250px] bg-white border-r border-gray-300">
        <table className="w-full border-separate border-spacing-0 text-sm">
          <thead>
            <tr className="h-[26px]">
              <th className="px-3 py-2 text-xs text-left text-blue-900 border-b border-gray-300">
                Full name
              </th>
            </tr>
          </thead>

          <tbody>
            {data.left.map((user) => (
              <tr key={user.id} className="h-[45px] hover:bg-gray-50">
                <td className="px-3 py-2 border-b border-gray-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-md bg-green-500" />
                      <span className="font-medium">{user.name}</span>
                    </div>
                    <FiMoreHorizontal />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* RIGHT TABLE */}
      <div className="overflow-x-auto scrollbar w-full">
        <table className="min-w-[1500px] border-separate border-spacing-0 text-sm">
          <thead>
            <tr>
              {[
                "Member ID",
                "Display name",
                "Email",
                "Role",
                "Status",
                "Auth",
                "Joined",
              ].map((col) => (
                <th
                  key={col}
                  className="h-[26px] px-3 py-2 text-xs text-left border-b border-gray-300"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.right.map((user) => (
              <tr key={user.id} className="h-[45px] hover:bg-gray-50">
                <td className="px-3 py-2 border-b border-gray-300">{user.id}</td>
                <td className="px-3 py-2 border-b border-gray-300">{user.id}</td>
                <td className="px-3 py-2 border-b border-gray-300">{user.email}</td>
                <td className="px-3 py-2 border-b border-gray-300">{user.role}</td>
                <td className="px-3 py-2 border-b border-gray-300">{user.status}</td>
                <td className="px-3 py-2 border-b border-gray-300">{user.auth}</td>
                <td className="px-3 py-2 border-b border-gray-300">{user.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}