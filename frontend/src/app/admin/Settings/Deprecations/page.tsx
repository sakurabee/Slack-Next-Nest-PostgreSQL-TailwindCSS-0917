'use client';

import { useState, useMemo } from 'react';
import { ExternalLink } from 'lucide-react';
import { SelectDropdown, GreenButton } from '@/components/ui/Admin/Element/AdminUI';
import {
  DEPRECATION_OPTIONS,
  APP_TYPE_OPTIONS,
  DEPRECATION_DETAILS,
  TABLE_COLUMNS,
} from '@/components/ui/Admin/Element/deprecations.constants';
import type { ImpactedApp, DeprecationKey } from '@/components/ui/Admin/Element/deprecations.types';

// Replace with API data when ready
const MOCK_APPS: ImpactedApp[] = [];

export default function DeprecationsPage() {
  const [deprecation, setDeprecation] = useState<DeprecationKey>('classic-apps');
  const [appType, setAppType]         = useState('all');

  const detail = DEPRECATION_DETAILS[deprecation];

  const filteredApps = useMemo(
    () => (appType === 'all' ? MOCK_APPS : MOCK_APPS.filter((a) => a.id === appType)),
    [appType]
  );

  return (
    <div className="px-8 py-6 max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">
        Apps &amp; Custom Integrations Impacted by Deprecations
      </h1>

      <div className="border border-gray-200 rounded-lg bg-white p-5 space-y-5">

        {/* ── Filter bar ── */}
        <div className="flex items-center gap-3">
          <SelectDropdown
            groups={DEPRECATION_OPTIONS}
            value={deprecation}
            onChange={(v) => setDeprecation(v as DeprecationKey)}
            className="w-64"
          />
          <SelectDropdown
            groups={APP_TYPE_OPTIONS}
            value={appType}
            onChange={setAppType}
            className="w-48"
          />
          <div className="ml-auto">
            <GreenButton variant="outline" className="px-5">Export</GreenButton>
          </div>
        </div>

        {/* ── Deprecation detail card ── */}
        {detail && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">{detail.label}</h2>

            <div className="flex items-start justify-between gap-8">
              {/* Description with inline link */}
              <p className="text-sm text-gray-700 leading-relaxed max-w-lg">
                {detail.description}
                {detail.linkText && (
                  <a href={detail.linkHref} className="text-blue-600 hover:underline">
                    {detail.linkText}
                  </a>
                )}
                {' '}to avoid any future service interruptions.
              </p>

              {/* Dates */}
              <div className="flex gap-8 shrink-0 text-sm">
                <div>
                  <p className="font-semibold text-gray-900">Date announced</p>
                  <p className="text-gray-700">{detail.dateAnnounced}</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Deprecation date</p>
                  <p className="text-gray-700">{detail.deprecationDate}</p>
                </div>
              </div>
            </div>

            {/* Announcement link */}
            {detail.announcementHref && (
              <a
                href={detail.announcementHref}
                className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mt-3"
              >
                View announcement <ExternalLink size={13} />
              </a>
            )}
          </div>
        )}

        {/* ── Table ── */}
        <div>
          <div className="grid grid-cols-3 text-xs text-gray-500 px-1 pb-1">
            {TABLE_COLUMNS.map((c) => <span key={c}>{c}</span>)}
          </div>
          <hr className="border-gray-300" />

          {filteredApps.length === 0 ? (
            <div className="py-16 text-center text-sm text-gray-500">No apps were found</div>
          ) : (
            filteredApps.map((app) => (
              <div
                key={app.id}
                className="grid grid-cols-3 text-sm text-gray-800 px-1 py-3 border-b border-gray-100 hover:bg-gray-50"
              >
                <span>{app.name}</span>
                <span>{app.collaborators}</span>
                <span>{app.lastUsedOn}</span>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
