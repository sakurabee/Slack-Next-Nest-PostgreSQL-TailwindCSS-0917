"use client";

export default function ExportSection() {
  return (
    <div>
      <p className="text-gray-700">
        Messages and files can be exported from your workspace with a Standard Export.
      </p>

      <div className="grid grid-cols-2 gap-6 mt-6 text-sm">
        <div>
          <h4 className="font-semibold mb-2">Here’s what’s included:</h4>
          <ul className="list-disc ml-5 text-gray-600">
            <li>Messages and file links sent in public channels</li>
            <li>App activity</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">What’s not included:</h4>
          <ul className="list-disc ml-5 text-gray-600">
            <li>Private channel messages</li>
            <li>Direct messages</li>
            <li>Editing and deletion logs</li>
          </ul>
        </div>
      </div>

      <div className="mt-6">
        <label className="block mb-2 font-medium">Export date range</label>

        <div className="flex gap-3">
          <select className="border rounded-md px-3 py-2">
            <option>Choose one...</option>
          </select>

          <button className="bg-gray-300 px-4 py-2 rounded-md">
            Start Export
          </button>
        </div>
      </div>
    </div>
  );
}