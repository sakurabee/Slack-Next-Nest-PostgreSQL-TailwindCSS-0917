import type { Meta, StoryObj } from "@storybook/react";
import { AboutRetentionTab } from "./AboutRetentionTab";

const meta: Meta<typeof AboutRetentionTab> = {
  title: "Components/ui/admin/Element/Setting/About/RetentionTab",
  component: AboutRetentionTab,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj<typeof AboutRetentionTab>;

export const Default: Story = {};
