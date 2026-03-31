// DKH
import type { Meta, StoryObj } from "@storybook/react";
import { DiscoverBox } from "./DiscoverBox";

const meta: Meta<typeof DiscoverBox> = {
  title: "components/Layout/Main/DiscoverBox",
  component: DiscoverBox,
  parameters: {
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof DiscoverBox>;

export const Default: Story = {
  args: {
    width: "w-[388px]",
    height: "h-[230px]",
    bgColor: "bg-gray-100",
    title: "Don’t see your workspace?",
    description:
      "Try signing in with a different email, or create a new workspace.",
    buttonText: "Try another email",
  },
};