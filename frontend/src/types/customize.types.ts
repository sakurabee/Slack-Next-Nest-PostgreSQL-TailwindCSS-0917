export type CustomizeTab =
  | 'emoji'
  | 'automated'
  | 'icon'
  | 'statuses'
  | 'prefixes';

export type Reaction = {
  id: string;
  emoji: string;
};

export type AutomatedMessage = {
  id: string;
  trigger: string;
  message: string;
  lastEditedBy: string;
};

export type StatusRow = {
  id: string;
  emoji: string;
  label: string;
  clearAfter: string;
};

export type Prefix = {
  id: string;
  prefix: string;
  description: string;
  addedBy: string;
};
