import type { AboutTab } from './about.types';

export const ABOUT_TABS: { label: string; value: AboutTab }[] = [
  { label: 'Overview',           value: 'overview'  },
  { label: 'Admins & Owners',    value: 'admins'    },
  { label: 'Retention & Exports', value: 'retention' },
];
