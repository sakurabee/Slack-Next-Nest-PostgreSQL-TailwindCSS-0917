import type { Meta, StoryObj } from "@storybook/react";
import { GrayButton } from "./AdminUI";

const meta: Meta<typeof GrayButton> = {
  title: "Components/ui/admin/Element/Setting/GrayButton",
  component: GrayButton,
  tags: ["autodocs"],
  argTypes: {
    disabled: { control: "boolean" },
    onClick: { action: "clicked" },
  },
};
export default meta;

type Story = StoryObj<typeof GrayButton>;

export const Default: Story = {
  args: { children: "Import/Export Data ▾" },
};
export const Save: Story = {
  args: { children: "Save" },
};
export const Disabled: Story = {
  args: { children: "Save", disabled: true },
};
