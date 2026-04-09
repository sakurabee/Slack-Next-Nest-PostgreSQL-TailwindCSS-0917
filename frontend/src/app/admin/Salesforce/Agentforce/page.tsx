'use client';

export default function AgentforcePage() {
  return (
    <div className="px-8 py-8 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Agentforce</h1>
      <p className="text-sm text-gray-500 mb-8">
        Deploy and manage Agentforce agents connected to your Slack workspace.
      </p>

      <div className="bg-white border border-gray-200 rounded-lg p-8 flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-2xl font-bold text-blue-600">A</span>
        </div>
        <h2 className="text-base font-semibold text-gray-900 mb-2">No agents connected yet</h2>
        <p className="text-sm text-gray-500 max-w-sm mb-6">
          Connect an Agentforce agent to automate tasks and assist your team directly in Slack channels.
        </p>
        <button className="px-5 py-2 border border-gray-300 text-sm rounded-md font-medium text-gray-700 hover:bg-gray-50">
          Connect Agent
        </button>
      </div>
    </div>
  );
}
