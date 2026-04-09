'use client';

export default function UserGroupsPage() {
  return (
    <div className="px-8 py-8 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">User Groups</h1>

      <div className="flex flex-col items-center justify-center py-16 text-center">
        {/* Illustration placeholder */}
        <div className="w-40 h-28 mb-6 relative flex items-center justify-center">
          <div className="flex gap-2">
            {[
              { bg: 'bg-teal-400', label: 'A' },
              { bg: 'bg-yellow-400', label: 'B' },
              { bg: 'bg-blue-400', label: 'C' },
            ].map((u) => (
              <div key={u.label} className={`w-12 h-12 rounded-lg ${u.bg} flex items-center justify-center text-white font-bold text-lg shadow`}>
                {u.label}
              </div>
            ))}
          </div>
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-xs font-bold">
            @
          </div>
        </div>

        <h2 className="text-base font-semibold text-gray-900 mt-4 mb-2">
          Organize your team with user groups
        </h2>
        <p className="text-sm text-gray-500 max-w-sm mb-6">
          User groups let you manage entire departments at once, by bundling them together in a group — like @sales or @marketing.{' '}
          <a href="#" className="text-green-700 hover:underline">Learn More</a>
        </p>

        <button className="px-5 py-2 bg-green-700 text-white text-sm rounded-md font-medium hover:bg-green-800">
          Edit User Groups
        </button>
      </div>
    </div>
  );
}
