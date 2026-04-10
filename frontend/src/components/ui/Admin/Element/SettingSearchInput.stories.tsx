import type { Meta, StoryObj } from "@storybook/react";
import { SearchInput } from "./AdminUI";

const meta: Meta<typeof SearchInput> = {
  title: "Components/ui/admin/Element/Setting/SearchInput",
  component: SearchInput,
  tags: ["autodocs"],
  argTypes: {
    value: { control: "text" },
    placeholder: { control: "text" },
    onChange: { action: "changed" },
  },
};
export default meta;

type Story = StoryObj<typeof SearchInput>;

export const Empty: Story = {
  args: { value: "", placeholder: "Search..." },
};
export const AutomatedMessages: Story = {
  args: { value: "", placeholder: "Search automated messages" },
};
export const AdminsAndOwners: Story = {
  args: { value: "", placeholder: "Search admins and owners" },
};
export const WithValue: Story = {
  args: { value: "billing", placeholder: "Search..." },
};
