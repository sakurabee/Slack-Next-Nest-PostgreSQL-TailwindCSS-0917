import type { Meta, StoryObj } from "@storybook/react";
import type { MessageContextType } from "@/providers/messageProvider";
import { MessageContext } from "@/providers/messageProvider";
import MessageItem from "./MessageItem";
import { ChannelMessage } from "@/types/message";

const noop = () => {};

const mockMessage: MessageContextType = {
  messagesByChannel: {},
  threadMessagesByParent: {},
  unreadByChannel: {},
  activeThreadParent: null,
  createMessage: noop,
  editMessage: noop,
  toggleEmoticon: noop,
  requestMessages: noop,
  requestThreadMessages: noop,
  openThread: noop,
  closeThread: noop,
  clearUnread: noop,
};

const base: ChannelMessage = {
  id: 1,
  content: "Hello Storybook!",
  sender_id: 1,
  channel_id: 1,
  parent_id: null,
  created_at: new Date().toISOString(),
  sender: { id: 1, name: "Sayan" },
  emoticons: [],
};

const meta: Meta<typeof MessageItem> = {
  title: "components/ui/message/MessageItem",
  component: MessageItem,
  decorators: [
    (Story) => (
      <MessageContext.Provider value={mockMessage}>
        <div className="max-w-2xl border border-gray-200 bg-white">
          <Story />
        </div>
      </MessageContext.Provider>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof MessageItem>;

export const Default: Story = {
  args: {
    message: base,
  },
};

export const NoReactions: Story = {
  args: {
    message: {
      ...base,
      id: 2,
      content: "No reactions",
    },
  },
};

export const ManyReactions: Story = {
  args: {
    message: {
      ...base,
      id: 3,
      content: "Lots of reactions!",
      emoticons: [
        { id: 1, message_id: 3, code: 1, creator_id: 2 },
        { id: 2, message_id: 3, code: 2, creator_id: 3 },
        { id: 3, message_id: 3, code: 1, creator_id: 4 },
      ],
    },
  },
};
