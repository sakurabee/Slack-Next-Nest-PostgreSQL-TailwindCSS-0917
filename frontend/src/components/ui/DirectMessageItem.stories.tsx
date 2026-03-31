import type { Meta, StoryObj } from "@storybook/react";
import DirectMessageItem from "./DirectMessageItem";

const meta: Meta<typeof DirectMessageItem> = {
  title: "components/ui/more/DirectMessageItem",
  component: DirectMessageItem,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};

export default meta;

type Story = StoryObj<typeof DirectMessageItem>;

export const Default: Story = {
  args: {
    name: "Alex Kim",
    message: "Hey — can you review the PR when you have a minute?",
    time: "2:14 PM",
    avatar: "/sidebar/init-avatar.png",
    online: true,
  },
};

export const Typing: Story = {
  args: {
    name: "Jordan Lee",
    message: "…",
    time: "Just now",
    avatar: "/sidebar/init-avatar.png",
    online: false,
    isTyping: true,
  },
};

export const Offline: Story = {
  args: {
    name: "Sam Rivera",
    message: "Sounds good, thanks!",
    time: "Yesterday",
    avatar: "/sidebar/init-avatar.png",
    online: false,
  },
};
