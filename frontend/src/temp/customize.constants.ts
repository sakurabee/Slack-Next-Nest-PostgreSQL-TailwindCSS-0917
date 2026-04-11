import type { CustomizeTab, Reaction, StatusRow, Prefix } from '../types/customize.types';

export const CUSTOMIZE_TABS: { label: string; value: CustomizeTab }[] = [
  { label: 'Emoji',              value: 'emoji'     },
  { label: 'Automated Messages', value: 'automated' },
  { label: 'Workspace Icon',     value: 'icon'      },
  { label: 'Statuses',           value: 'statuses'  },
  { label: 'Channel Prefixes',   value: 'prefixes'  },
];

export const DEFAULT_REACTIONS: Reaction[] = [
  { id: 'check',        emoji:  "/images/MessageActionToolbar/check.png"},
  { id: 'eyes',         emoji: "/images/MessageActionToolbar/eyes.png" },
  { id: 'raised_hands', emoji: "/images/MessageActionToolbar/reaction.png" },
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

