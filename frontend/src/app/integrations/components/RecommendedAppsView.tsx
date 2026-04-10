'use client';

import { useState } from 'react';

export default function RecommendedAppsView({ displayName }: { displayName: string }) {
    const [search, setSearch] = useState('');

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Recommended apps</h1>
            <p className="text-sm text-gray-500 mb-6">
                These apps will appear in a recommended category in the app browser for {displayName}.
            </p>

            <p className="text-sm font-semibold text-gray-800 mb-2">Find an app to recommend</p>
            <div className="relative mb-8 max-w-2xl">
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search for an app..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-400" />
            </div>

            <p className="text-sm font-semibold text-gray-800 mb-6">Your Recommended Apps</p>

            <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-28 h-28 mb-4 flex items-end justify-center">
                    <svg viewBox="0 0 120 100" width="120" height="100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="20" y="40" width="80" height="55" rx="4" fill="#F5A623" />
                        <rect x="20" y="40" width="80" height="10" rx="2" fill="#E8941A" />
                        <rect x="48" y="20" width="24" height="30" rx="3" fill="#F5A623" />
                        <rect x="30" y="28" width="16" height="4" rx="2" fill="#4A90D9" transform="rotate(-15 30 28)" />
                        <rect x="42" y="22" width="16" height="4" rx="2" fill="#E74C3C" transform="rotate(5 42 22)" />
                        <rect x="55" y="18" width="16" height="4" rx="2" fill="#2ECC71" transform="rotate(-8 55 18)" />
                        <rect x="67" y="24" width="14" height="4" rx="2" fill="#9B59B6" transform="rotate(12 67 24)" />
                        <rect x="52" y="85" width="16" height="10" rx="2" fill="#C47A15" />
                        <circle cx="60" cy="50" r="5" fill="#C47A15" />
                    </svg>
                </div>
                <p className="text-base font-semibold text-gray-800 mb-1">No recommended apps at the moment</p>
                <p className="text-sm text-gray-500 mb-2">When you recommend an app, It will appear here.</p>
                <a href="#" className="text-sm text-blue-600 hover:underline">Search for an app to recommend</a>
            </div>
        </div>
    );
}
