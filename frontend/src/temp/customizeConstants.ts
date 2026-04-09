import type { CustomizeTab, Reaction, StatusRow, Prefix } from '../types/customizeTypes';

export const CUSTOMIZE_TABS: { label: string; value: CustomizeTab }[] = [
  { label: 'Emoji',              value: 'emoji'     },
  { label: 'Automated Messages', value: 'automated' },
  { label: 'Workspace Icon',     value: 'icon'      },
  { label: 'Statuses',           value: 'statuses'  },
  { label: 'Channel Prefixes',   value: 'prefixes'  },
];

export const DEFAULT_REACTIONS: Reaction[] = [
  { id: 'check',        emoji: '✅' },
  { id: 'eyes',         emoji: '👀' },
  { id: 'raised_hands', emoji: '🙌' },
];

export const TOOLBAR_EXTRA = ['😄', '😊', '↩️', '🔖', '⋮'] as const;

export const CLEAR_OPTIONS = [
  "Don't clear",
  '30 minutes',
  '1 hour',
  '4 hours',
  'Today',
  'This week',
] as const;

export const INITIAL_STATUSES: StatusRow[] = [
  { id: '1', emoji: '📅', label: 'In a meeting',     clearAfter: '1 hour'      },
  { id: '2', emoji: '🚌', label: 'Commuting',        clearAfter: '30 minutes'  },
  { id: '3', emoji: '🤒', label: 'Out sick',         clearAfter: 'Today'       },
  { id: '4', emoji: '🌴', label: 'Vacationing',      clearAfter: "Don't clear" },
  { id: '5', emoji: '🏠', label: 'Working remotely', clearAfter: 'Today'       },
];

export const INITIAL_PREFIXES: Prefix[] = [
  { id: '1', prefix: 'help', description: 'For questions, assistance, and resources on a topic', addedBy: 'Slack' },
  { id: '2', prefix: 'proj', description: 'For collaboration on and discussion about a project',  addedBy: 'Slack' },
  { id: '3', prefix: 'team', description: 'For updates and work from a department or team',       addedBy: 'Slack' },
];

export const ICON_TIPS = [
  'Use a solid background color.',
  'Use a graphical logo or image rather than text.',
  'Leave some space around your icon.',
  'Upload an image that is at least 132 × 132 pixels and no larger than 4000 × 4000 pixels.',
  'File size must be less than 10 MB.',
] as const;

export const STATUS_TIPS = [
  'Keep it short',
  'Avoid acronyms',
  'Pick the perfect emoji: this is key.',
] as const;

// Inline SVG chevron for selects — avoids repeating the data URI
export const SELECT_CHEVRON_STYLE: React.CSSProperties = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
  backgroundPosition: 'right 8px center',
  minWidth: '120px',
};
