import type { Meta, StoryObj } from "@storybook/react";
import { CustomizeChannelPrefixesTab } from "./CustomizeChannelPrefixesTab";

const meta: Meta<typeof CustomizeChannelPrefixesTab> = {
  title: "Components/ui/admin/Element/Setting/Customize/ChannelPrefixesTab",
  component: CustomizeChannelPrefixesTab,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj<typeof CustomizeChannelPrefixesTab>;

export const Default: Story = {};
export const WithPrefixes: Story = {};
