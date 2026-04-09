'use client';

export default function ImportExportPage() {
  return (
    <div className="px-8 py-8 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Import & export data</h1>
      <p className="text-sm text-gray-500 mb-8">
        Import data into your workspace or export message and file data.
      </p>

      <div className="space-y-4">
        <div className="bg-white border border-gray-200 rounded-lg p-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-gray-900">Export message data</p>
            <p className="text-sm text-gray-500 mt-0.5">
              Download a zip file of all public channel messages. Requires workspace owner approval.
            </p>
          </div>
          <button className="shrink-0 px-3 py-1.5 border border-gray-300 text-sm rounded-md text-gray-700 hover:bg-gray-50">
            Start Export
          </button>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-gray-900">Import from another tool</p>
            <p className="text-sm text-gray-500 mt-0.5">
              Bring in messages and files from HipChat, Campfire, or a Slack export.
            </p>
          </div>
          <button className="shrink-0 px-3 py-1.5 border border-gray-300 text-sm rounded-md text-gray-700 hover:bg-gray-50">
            Start Import
          </button>
        </div>
      </div>
    </div>
  );
}
