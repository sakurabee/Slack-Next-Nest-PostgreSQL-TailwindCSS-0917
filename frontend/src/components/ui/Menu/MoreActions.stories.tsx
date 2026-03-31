// stories/Moreactions.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import Moreactions from "./MoreActions";

const meta: Meta<typeof Moreactions> = {
  title: "components/ui/menu/MoreActions",
  component: Moreactions,
  parameters: {
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof Moreactions>;

export const Default: Story = {
  render: () => <Moreactions />,
};