import type { Meta, StoryObj } from "@storybook/react";
import { CustomizeEmojiTab } from "./CustomizeEmojiTab";

const meta: Meta<typeof CustomizeEmojiTab> = {
  title: "Components/ui/admin/Element/Setting/Customize/EmojiTab",
  component: CustomizeEmojiTab,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj<typeof CustomizeEmojiTab>;

export const Default: Story = {};
