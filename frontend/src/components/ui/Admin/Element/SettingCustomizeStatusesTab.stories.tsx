import type { Meta, StoryObj } from "@storybook/react";
import { CustomizeStatusesTab } from "./CustomizeStatusesTab";

const meta: Meta<typeof CustomizeStatusesTab> = {
  title: "Components/ui/admin/Element/Setting/Customize/StatusesTab",
  component: CustomizeStatusesTab,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj<typeof CustomizeStatusesTab>;

export const Default: Story = {};
