import type { Meta, StoryObj } from "@storybook/react";
import ChannelMenu from "./ChannelMenu";

const meta: Meta<typeof ChannelMenu> = {
  title: "components/ui/channel/ChannelBar/ChannelMenu",
  component: ChannelMenu,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <div className="relative min-h-[240px] min-w-[320px] bg-[#1a1d21] p-4">
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof ChannelMenu>;

export const Default: Story = {};
