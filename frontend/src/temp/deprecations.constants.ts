import type { SelectGroup } from '../components/ui/Admin/Element/AdminUI';
import type { DeprecationItem, DeprecationKey } from '../types/deprecations.types';

export const DEPRECATION_OPTIONS: SelectGroup[] = [
  {
    groupLabel: 'Deprecations',
    options: [
      { value: 'legacy-bot',   label: 'Legacy Custom Bot Deprecation' },
      { value: 'classic-apps', label: 'Classic Apps Deprecation'      },
      { value: 'files-upload', label: 'files.upload API Deprecation'  },
    ],
  },
];

export const APP_TYPE_OPTIONS: SelectGroup[] = [
  {
    groupLabel: 'App Type',
    options: [
      { value: 'all',         label: 'All Types'                 },
      { value: 'marketplace', label: 'Live in Slack Marketplace' },
      { value: 'internal',    label: 'Internal Apps'             },
      { value: 'custom',      label: 'Custom Integrations'       },
      { value: 'tester',      label: 'Tester Tokens - legacy'    },
    ],
  },
];

export const DEPRECATION_DETAILS: Record<DeprecationKey, DeprecationItem> = {
  'classic-apps': {
    value: 'classic-apps',
    label: 'Classic Apps Deprecation',
    description:
      'Classic apps will continue to work for the foreseeable future. However, Classic apps are considered a legacy method of integrating with Slack and new Classic apps cannot be created. It is highly recommend to ',
    linkText: 'update your Classic App to a modern Slack app',
    linkHref: '#',
    dateAnnounced: 'September 30, 2024',
    deprecationDate: 'ON HOLD',
    announcementHref: '#',
  },
  'legacy-bot': {
    value: 'legacy-bot',
    label: 'Legacy Custom Bot Deprecation',
    description:
      'Legacy custom bots are being deprecated. Please migrate to the Slack app platform to continue using bot functionality. It is highly recommend to ',
    linkText: 'learn more about migrating bots',
    linkHref: '#',
    dateAnnounced: 'January 1, 2024',
    deprecationDate: 'TBD',
    announcementHref: '#',
  },
  'files-upload': {
    value: 'files-upload',
    label: 'files.upload API Deprecation',
    description: 'The files.upload API method is being deprecated. Please migrate to the new ',
    linkText: 'files.getUploadURLExternal API',
    linkHref: '#',
    dateAnnounced: 'March 15, 2024',
    deprecationDate: 'March 15, 2025',
    announcementHref: '#',
  },
};

export const TABLE_COLUMNS = ['Impacted App', 'Collaborators', 'Last used on'] as const;
