import type { Meta, StoryObj } from "@storybook/react";
import { NativeSelect } from "./AdminUI";

const meta: Meta<typeof NativeSelect> = {
  title: "Components/ui/admin/Element/Setting/NativeSelect",
  component: NativeSelect,
  tags: ["autodocs"],
  argTypes: {
    onChange: { action: "changed" },
  },
};
export default meta;

type Story = StoryObj<typeof NativeSelect>;

export const ClearAfter: Story = {
  args: {
    options: ["Don't clear", "30 minutes", "1 hour", "4 hours", "Today", "This week"],
    value: "1 hour",
  },
};
export const PageSize: Story = {
  args: { options: ["10", "25", "50"], value: "10" },
};
export const SortBy: Story = {
  args: { options: ["Role", "Name"], value: "Role" },
};
export const ObjectOptions: Story = {
  args: {
    options: [
      { label: "All Types", value: "all" },
      { label: "Internal Apps", value: "internal" },
      { label: "Custom Integrations", value: "custom" },
    ],
    value: "all",
  },
};
