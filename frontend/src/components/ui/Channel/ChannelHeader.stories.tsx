import type { Meta, StoryObj } from "@storybook/react";
import ChannelHeader from "./ChannelHeader";
import { ChannelProvider } from "@/providers/channelProvider"; 
import { AuthProvider } from "@/providers/authProvider";

const meta: Meta<typeof ChannelHeader> = {
  title: "components/ui/channel/ChannelHeader",
  component: ChannelHeader,
  args: {
    placeholder: "Channel Header",
  },
  decorators: [
    (Story) => (
      <AuthProvider>
        <ChannelProvider>
          <Story />
        </ChannelProvider>
      </AuthProvider>
    ),
  ],
}
export default meta;

type Story = StoryObj<typeof ChannelHeader>;

export const Default: Story = {};