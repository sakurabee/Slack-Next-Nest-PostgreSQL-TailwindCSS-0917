import type { Meta, StoryObj } from "@storybook/react";
import { TooltipBottom } from "./TooltipBottom";

const meta: Meta<typeof TooltipBottom> = {
  title: "components/ui/more/TooltipBottom",
  component: TooltipBottom,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
};

export default meta;

type Story = StoryObj<typeof TooltipBottom>;

export const Default: Story = {
  args: {
    text: "Tooltip below",
    children: <button type="button" className="rounded border border-gray-400 px-3 py-1 text-sm">Hover me</button>,
  },
};
