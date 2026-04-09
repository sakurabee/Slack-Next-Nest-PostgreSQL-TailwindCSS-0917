'use client';

export default function SlackConnectConnectionsPage() {
  return (
    <div className="px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-10">Connections</h1>

      <div className="flex flex-col items-center justify-center py-16 text-center">
        {/* Illustration */}
        <div className="w-24 h-20 mb-6 relative flex items-center justify-center">
          <div className="w-14 h-14 bg-teal-400 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow absolute -left-2 top-0">
            #
          </div>
          <div className="w-10 h-10 bg-green-300 rounded-lg absolute right-0 top-2 flex items-center justify-center">
            <div className="w-6 h-6 rounded-full bg-gray-700" />
          </div>
        </div>

        <p className="text-sm text-gray-600 max-w-xs mb-6">
          When you work with other organizations in channels or DMs, those organizations will appear here.
        </p>

        <button className="px-5 py-2 border border-gray-300 text-sm rounded-md font-medium text-gray-700 hover:bg-gray-50">
          Share Channel
        </button>

        <a href="#" className="mt-3 text-sm text-green-700 hover:underline">
          Learn more about Slack Connect
        </a>
      </div>
    </div>
  );
}
