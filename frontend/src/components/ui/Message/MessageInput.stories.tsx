import type { Meta, StoryObj } from "@storybook/react";
import type { MessageContextType } from "@/providers/messageProvider";
import { MessageContext } from "@/providers/messageProvider";
import MessageInput from "./MessageInput";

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

/* ================= META ================= */

const meta: Meta<typeof MessageInput> = {
  title: "components/ui/message/MessageInput",
  component: MessageInput,
  decorators: [
    (Story) => (
      <MessageContext.Provider value={mockMessage}>
        <Story />
      </MessageContext.Provider>
    ),
  ],
  args: {
    placeholder: "Message #frontend-team",
  },
};

export default meta;

type Story = StoryObj<typeof MessageInput>;

/* ================= UTIL ================= */

const withLogger = (args: any) => ({
  ...args,
  onSend: (msg: string) => console.log("[MessageInput]", msg),
});

/* ================= STORIES ================= */

// 1. Default
export const Default: Story = {
  args: withLogger({}),
};

// 2. Placeholder variation
export const CustomPlaceholder: Story = {
  args: withLogger({
    placeholder: "Message #design-system",
  }),
};

// 3. Dense container (layout constraint)
export const Compact: Story = {
  render: (args) => (
    <div className="w-[420px] border p-2">
      <MessageInput {...withLogger(args)} />
    </div>
  ),
};

// 4. Dark surface (visual test)
export const DarkSurface: Story = {
  render: (args) => (
    <div className="bg-gray-900 p-6">
      <MessageInput {...withLogger(args)} />
    </div>
  ),
};

// 5. Long placeholder (edge case)
export const LongPlaceholder: Story = {
  args: withLogger({
    placeholder:
      "Type a very long placeholder to validate wrapping and layout behavior",
  }),
};

// 6. Playground (developer-friendly)
export const Playground: Story = {
  args: withLogger({}),
  parameters: {
    docs: {
      description: {
        story:
          "Use controls to experiment with props. This is the primary development entry point.",
      },
    },
  },
};