import type { Decorator, Meta, StoryObj } from "@storybook/react";
import EmoticonSelector from "./EmoticonSelector";
import { MessageProvider } from "@/providers/messageProvider";
import { AuthProvider } from "@/providers/authProvider";
import { ChannelProvider } from "@/providers/channelProvider";

const withMessage: Decorator = (Story) => (
  <AuthProvider>
    <ChannelProvider>
      <MessageProvider>
        <Story />
      </MessageProvider>
    </ChannelProvider>
  </AuthProvider>
);

const meta: Meta<typeof EmoticonSelector> = {
  title: "components/ui/emoticon/EmoticonSelector",
  component: EmoticonSelector,
  args: {
    messageId: 1,
  },
  decorators: [withMessage],
};

export default meta;

type Story = StoryObj<typeof EmoticonSelector>;

export const Default: Story = {};
