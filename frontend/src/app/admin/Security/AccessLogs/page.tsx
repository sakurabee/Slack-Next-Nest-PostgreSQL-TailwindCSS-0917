'use client';

import { Search } from 'lucide-react';

export default function AccessLogsPage() {
  return (
    <div className="px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Access logs</h1>
      <p className="text-sm text-gray-500 mb-6">
        Review sign-in activity and access events for your workspace members.
      </p>

      <div className="relative mb-4 max-w-sm">
        <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          placeholder="Search by member or IP address"
          className="pl-8 pr-3 py-2 border border-gray-300 rounded-md text-sm w-full focus:outline-none focus:ring-1 focus:ring-green-600"
        />
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Member</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Event</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">IP address</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={4} className="px-4 py-16 text-center text-sm text-gray-400">
                No access log entries found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
