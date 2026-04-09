'use client';

export default function DeprecationsPage() {
  return (
    <div className="px-8 py-8 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Deprecations</h1>
      <p className="text-sm text-gray-500 mb-6">
        Features and APIs that are scheduled for deprecation in your workspace.
      </p>

      <div className="flex items-center justify-center h-48 bg-white border border-gray-200 rounded-lg text-sm text-gray-400">
        No active deprecations for your workspace.
      </div>
    </div>
  );
}
