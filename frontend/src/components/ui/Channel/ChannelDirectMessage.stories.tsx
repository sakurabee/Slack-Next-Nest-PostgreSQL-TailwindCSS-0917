import type { Meta, StoryObj } from "@storybook/react";
import ChannelDirectMessage from "./ChannelDirectMessage";

// 1. Meta configuration
const meta: Meta<typeof ChannelDirectMessage> = {
  title: "components/ui/channel/ChannelDirectMessage",
  component: ChannelDirectMessage,
  tags: ['autodocs'],
};
export default meta;
// 2. Story type
type Story = StoryObj<typeof ChannelDirectMessage>;

// 3. Stories
export const Default: Story = {
  args: {
    title: "AAAA",
    variant: "activity",

    messages: {
      "activityData": "sfddf"
    },

    activityItems: {
      "activityData": "sf"
    }
  }
};