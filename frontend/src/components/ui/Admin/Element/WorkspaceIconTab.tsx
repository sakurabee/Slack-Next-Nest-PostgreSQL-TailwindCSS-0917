'use client';

import { useRef, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';

export function WorkspaceIconTab() {
  const { user } = useAuth();
  const workspaceName = user?.display_name || user?.name || 'JP';
  const initials = workspaceName.slice(0, 2).toUpperCase();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState('No file chosen');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileName(file ? file.name : 'No file chosen');
  };

  return (
    <div className="space-y-5">
      {/* Current icon row */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-lg bg-[#3d2b5e] flex items-center justify-center text-white font-bold text-lg shrink-0">
          {initials}
        </div>
        <div>
          <p className="font-semibold text-gray-900 text-sm">{workspaceName}</p>
          <p className="text-sm text-gray-600">This icon will be used to identify your workspace in Slack.</p>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-2 gap-8 items-start">
        {/* Left — Guidelines */}
        <div>
          <h2 className="text-base font-bold text-gray-900 mb-2">Workspace Icon Guidelines</h2>
          <p className="text-sm text-gray-700 mb-3 leading-relaxed">
            Your workspace icon is a way for you to visually identify the{' '}
            <strong>{workspaceName}</strong> workspace. It is used in the desktop and mobile apps,
            and on your workspace admin site. It&apos;s most helpful when you&apos;re on multiple
            Slack workspaces.
          </p>
          <p className="text-sm text-gray-700 mb-2">Some tips on choosing a good icon:</p>
          <ul className="list-disc list-outside pl-5 space-y-1 text-sm text-gray-700">
            <li>Use a solid background color.</li>
            <li>Use a graphical logo or image rather than text.</li>
            <li>Leave some space around your icon.</li>
            <li>
              Upload an image that is at least 132 × 132 pixels and no larger than 4000 × 4000
              pixels.
            </li>
            <li>File size must be less than 10 MB.</li>
          </ul>
        </div>

        {/* Right — Upload */}
        <div>
          <h2 className="text-base font-bold text-gray-900 mb-3">Upload a New Icon</h2>
          {/* Native file input styled to match the image */}
          <div className="flex items-center gap-2 mb-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-2 py-0.5 text-sm border border-gray-400 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-sm transition-colors"
            >
              Choose File
            </button>
            <span className="text-sm text-gray-500">{fileName}</span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
          <button
            type="button"
            className="px-4 py-1.5 text-sm border border-gray-400 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-sm transition-colors font-medium"
          >
            Upload Icon
          </button>
        </div>
      </div>
    </div>
  );
}
