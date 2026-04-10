import type { Meta, StoryObj } from "@storybook/react";
import { Checkbox } from "./AdminUI";

const meta: Meta<typeof Checkbox> = {
  title: "Components/ui/admin/Element/Setting/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  argTypes: {
    checked: { control: "boolean" },
    label: { control: "text" },
    description: { control: "text" },
    onChange: { action: "changed" },
  },
};
export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Unchecked: Story = {
  args: { checked: false, label: "Allow automated messages" },
};
export const Checked: Story = {
  args: { checked: true, label: "Allow automated messages" },
};
export const WithDescription: Story = {
  args: {
    checked: true,
    label: "Allow free trials to start automatically",
    description: "Slack occasionally provides free trials to teams we believe would benefit from premium features. You won't be charged when the trial ends.",
  },
};
export const Disabled: Story = {
  args: { checked: false, label: "Require admin approval", description: undefined },
};
