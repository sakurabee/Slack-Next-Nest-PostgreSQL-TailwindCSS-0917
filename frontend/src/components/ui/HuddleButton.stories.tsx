import type { Meta, StoryObj } from "@storybook/react";
import HuddleButton from "./HuddleButton";

const meta: Meta<typeof HuddleButton> = {
  title: "components/ui/more/HuddleButton",
  component: HuddleButton,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
};

export default meta;

type Story = StoryObj<typeof HuddleButton>;

export const Default: Story = {
  args: {
    onClick: () => {},
  },
};
