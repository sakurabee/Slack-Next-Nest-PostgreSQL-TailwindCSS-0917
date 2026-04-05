export type MessageUser = {
  id: number;
  name?: string;
  username?: string;
  email?: string;
  avatar?: string;
  display_name?: string | null;
  status?: string;
};

export type MessageEmoji = {
  id: number;
  message_id: number;
  name?: string;
  value?: string;
  count?: number;
  users?: MessageUser[];
};

export type MessageFile = {
  id: number;
  message_id: number;
  url?: string;
  name?: string;
  mime_type?: string;
  size?: number;
};

export type MessageEmoticon = {
  id: number;
  message_id: number;
  code: number;
  creator_id: number;
  creator?: MessageUser;
};

export type ChannelMessage = {
  id: number;
  content: string;
  sender_id: number;
  channel_id: number;
  parent_id: number | null;
  created_at?: string;
  updated_at?: string;
  sender?: MessageUser;
  user?: MessageUser;
  emojis?: MessageEmoji[];
  /** Nest returns `emoticons` relation from DB */
  emoticons?: MessageEmoticon[];
  files?: MessageFile[];
  /** True for synthetic system notifications (e.g. member joined) — never persisted */
  is_system?: boolean;
};

export type MessageCreatePayload = {
  content: string;
  sender_id: number;
  channel_id: number;
  parent_id: number | null;
};

export type ThreadPreview = {
  parent_id: number;
  reply_count: number;
  participants: { id: number; avatar: string | null; name: string }[];
  latest_reply_at: string | null;
};
