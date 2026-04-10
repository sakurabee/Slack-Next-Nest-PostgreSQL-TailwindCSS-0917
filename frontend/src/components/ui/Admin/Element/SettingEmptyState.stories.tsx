import type { Meta, StoryObj } from "@storybook/react";
import { EmptyState } from "./AdminUI";

const meta: Meta<typeof EmptyState> = {
  title: "Components/ui/admin/Element/Setting/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  argTypes: {
    message: { control: "text" },
  },
};
export default meta;

type Story = StoryObj<typeof EmptyState>;

export const NoBillingHistory: Story = {
  args: { message: "No billing history found" },
};
export const NoAppsFound: Story = {
  args: { message: "No apps were found" },
};
export const NoResults: Story = {
  args: { message: "No results match your search" },
};
