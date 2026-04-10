import type { AboutTab } from '../types/about.types';

export const ABOUT_TABS: { label: string; value: AboutTab }[] = [
  { label: 'Overview',            value: 'overview'  },
  { label: 'Admins & Owners',     value: 'admins'    },
  { label: 'Retention & Exports', value: 'retention' },
];

export const ADMIN_SORT_OPTIONS = ['Role', 'Name'] as const;
export type AdminSortOption = typeof ADMIN_SORT_OPTIONS[number];

export const RETENTION_ITEMS = [
  {
    title: 'Messages',
    body:  'Messages are kept for 365 days. Edit history and messages deleted by people or apps are also saved for 365 days.',
  },
  {
    title: 'Files',
    body:  'Files are kept for 365 days. Files deleted by people or apps are also saved for 365 days.',
  },
  {
    title: 'Canvases and lists',
    body:  'Canvases and lists are kept for 365 days. Canvases and lists deleted by people or apps are also saved for 365 days.',
  },
] as const;
