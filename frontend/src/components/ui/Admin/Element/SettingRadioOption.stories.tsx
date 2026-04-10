import type { Meta, StoryObj } from "@storybook/react";
import { RadioOption } from "./AdminUI";

const meta: Meta<typeof RadioOption> = {
  title: "Components/ui/admin/Element/Setting/RadioOption",
  component: RadioOption,
  tags: ["autodocs"],
  argTypes: {
    checked: { control: "boolean" },
    label: { control: "text" },
    onChange: { action: "changed" },
  },
};
export default meta;

type Story = StoryObj<typeof RadioOption>;

export const Unselected: Story = {
  args: { name: "role", value: "any", checked: false, label: "Any Full Member of this workspace" },
};
export const Selected: Story = {
  args: { name: "role", value: "any", checked: true, label: "Any Full Member of this workspace" },
};
export const PurchaseRoleGroup: Story = {
  render: () => (
    <div className="space-y-2">
      <RadioOption name="purchase" value="any"    checked={true}  onChange={() => {}} label="Any Full Member of this workspace" />
      <RadioOption name="purchase" value="owners" checked={false} onChange={() => {}} label="Only Workspace Owners" />
    </div>
  ),
};
export const EmailDisplayGroup: Story = {
  render: () => (
    <div className="space-y-2">
      <RadioOption name="email" value="none" checked={true}  onChange={() => {}} label="No one" />
      <RadioOption name="email" value="jp"   checked={false} onChange={() => {}} label="Members and guests of JP" />
      <RadioOption name="email" value="both" checked={false} onChange={() => {}} label="Members and guests of JP, plus external organizations" />
    </div>
  ),
};
