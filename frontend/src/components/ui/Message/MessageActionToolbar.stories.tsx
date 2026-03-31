import type { Meta, StoryObj } from "@storybook/react";
import type { MessageContextType } from "@/providers/messageProvider";
import { MessageContext } from "@/providers/messageProvider";
import MessageActionToolbar from "./MessageActionToolbar";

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

const meta: Meta<typeof MessageActionToolbar> = {
  title: "components/ui/Message/MessageActionToolbar",
  component: MessageActionToolbar,
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <MessageContext.Provider value={mockMessage}>
        <div className="p-16">
          <Story />
        </div>
      </MessageContext.Provider>
    ),
  ],
  args: {
    messageId: 1,
    hideThreadAction: false,
    setToolbarActive: () => {},
  },
};

export default meta;

type Story = StoryObj<typeof MessageActionToolbar>;

export const Default: Story = {};