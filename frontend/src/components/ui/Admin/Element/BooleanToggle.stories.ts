import type { Meta, StoryObj } from "@storybook/react";
import BooleanToggle from "./BooleanToggle";

const meta: Meta<typeof BooleanToggle> = {
  title: "Components/ui/admin/Element/BooleanToggle",
  component: BooleanToggle,
};

export default meta;

type Story = StoryObj<typeof BooleanToggle>;

export const DisabledChecked: Story = {
  args: {
    checked: true,
    disabled: true,
  },
};

export const Off: Story = {
  args: {
    checked: false,
  },
};

export const On: Story = {
  args: {
    checked: true,
  },
};