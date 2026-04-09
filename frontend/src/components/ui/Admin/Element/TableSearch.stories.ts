import type { Meta, StoryObj } from "@storybook/react";
import { TableSearch } from "./TableSearch";

const meta: Meta<typeof TableSearch> = {
  title: "components/ui/Admin/element/TableSearch",
  component: TableSearch,
};

export default meta;

type Story = StoryObj<typeof TableSearch>;

export const Default: Story = {
  args: {
    memberCount: 1,
  },
};

export const MultipleMembers: Story = {
  args: {
    memberCount: 42,
  },
};