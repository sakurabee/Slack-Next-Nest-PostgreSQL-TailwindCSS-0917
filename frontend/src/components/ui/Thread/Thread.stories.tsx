import type { Meta, StoryObj } from "@storybook/react";
import type { ChannelMessage } from "@/types/message";
import type { MessageContextType } from "@/providers/messageProvider";
import { MessageContext } from "@/providers/messageProvider";
import Thread from "./Thread";

const parent: ChannelMessage = {
  id: 101,
  content: "Can we align on the launch checklist before Friday?",
  sender_id: 1,
  channel_id: 1,
  parent_id: null,
  created_at: new Date().toISOString(),
  sender: { id: 1, name: "Taylor", display_name: "Taylor" },
  emoticons: [],
};

const replies: ChannelMessage[] = [
  {
    id: 102,
    content: "Yes — I’ll add the QA section today.",
    sender_id: 2,
    channel_id: 1,
    parent_id: 101,
    created_at: new Date().toISOString(),
    sender: { id: 2, name: "Morgan", display_name: "Morgan" },
    emoticons: [],
  },
];

const noop = () => {};

const mockMessageContext: MessageContextType = {
  messagesByChannel: {},
  threadMessagesByParent: { [parent.id]: replies },
  unreadByChannel: {},
  activeThreadParent: parent,
  createMessage: noop,
  editMessage: noop,
  toggleEmoticon: noop,
  requestMessages: noop,
  requestThreadMessages: noop,
  openThread: noop,
  closeThread: noop,
  clearUnread: noop,
};

const meta: Meta<typeof Thread> = {
  title: "components/ui/thread/Thread",
  component: Thread,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <MessageContext.Provider value={mockMessageContext}>
        <div className="h-[520px] w-[400px] border border-gray-200">
          <Story />
        </div>
      </MessageContext.Provider>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Thread>;

export const WithReplies: Story = {};
