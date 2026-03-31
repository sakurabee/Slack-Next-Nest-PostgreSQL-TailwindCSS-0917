import type { Meta, StoryObj } from "@storybook/react";
import ChannelDirectEmpty from "./ChannelDirectEmpty";

const meta: Meta<typeof ChannelDirectEmpty> = {
  title: "components/ui/channel/ChannelDirectEmpty",
  component: ChannelDirectEmpty,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    backgrounds: { default: "dark" },
  },
  decorators: [
    (Story) => (
      <div className="min-h-[360px] min-w-[360px] bg-[#1a1d21] p-4">
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof ChannelDirectEmpty>;

export const Default: Story = {};
