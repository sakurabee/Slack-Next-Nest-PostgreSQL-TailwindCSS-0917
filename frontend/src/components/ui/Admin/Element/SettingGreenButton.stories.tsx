import type { Meta, StoryObj } from "@storybook/react";
import { GreenButton } from "./AdminUI";

const meta: Meta<typeof GreenButton> = {
  title: "Components/ui/admin/Element/Setting/GreenButton",
  component: GreenButton,
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "radio", options: ["solid", "outline"] },
    disabled: { control: "boolean" },
    onClick: { action: "clicked" },
  },
};
export default meta;

type Story = StoryObj<typeof GreenButton>;

export const Solid: Story = {
  args: { children: "Save Settings", variant: "solid" },
};
export const Outline: Story = {
  args: { children: "Export", variant: "outline" },
};
export const Disabled: Story = {
  args: { children: "Save Settings", variant: "solid", disabled: true },
};
export const AddCustomEmoji: Story = {
  args: { children: "Add Custom Emoji", variant: "solid" },
};
export const UpgradeToPro: Story = {
  args: { children: "Upgrade To Pro", variant: "solid" },
};
