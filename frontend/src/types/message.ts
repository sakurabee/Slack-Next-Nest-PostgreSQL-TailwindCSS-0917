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

export type MessageContextType = {
  messagesByChannel: Record<number, ChannelMessage[]>;
  threadMessagesByParent: Record<number, ChannelMessage[]>;
  threadPreviewsByParent: Record<number, ThreadPreview>;
  unreadByChannel: Record<number, number>;
  mentionCount: number;
  activeThreadParent: ChannelMessage | null;
  createMessage: (input: { content: string; parent_id?: number | null; channel_id?: number }) => void;
  createMessageWithFiles: (input: { content: string; files: File[]; parent_id?: number | null; channel_id?: number }) => Promise<void>;
  editMessage: (input: { id: number; content: string; channel_id?: number }) => void;
  deleteMessage: (input: { id: number; channel_id?: number }) => void;
  toggleEmoticon: (input: { message_id: number; code: number; channel_id?: number }) => void;
  requestMessages: (channelId?: number | null) => void;
  requestThreadMessages: (parentId: number, channelId?: number | null) => void;
  requestThreadPreview: (parentId: number, channelId: number) => void;
  openThread: (message: ChannelMessage) => void;
  closeThread: () => void;
  clearUnread: (channelId: number) => void;
  clearMentions: () => void;
};
