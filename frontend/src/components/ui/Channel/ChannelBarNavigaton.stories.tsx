import type { Meta, StoryObj } from "@storybook/react";
import ChannelBarNavigation from "./ChannelBarNavigation";

// 1. Meta configuration
const meta: Meta<typeof ChannelBarNavigation> = {
  title: "components/ui/channel/ChannelBarNavigation",
  component: ChannelBarNavigation,
  tags: ['autodocs'],
};
export default meta;
// 2. Story type
type Story = StoryObj<typeof ChannelBarNavigation>;

// 3. Stories
export const Default: Story = {};