import type { Meta, StoryObj } from "@storybook/react";
import CustomButton from "./channel_button";

const meta: Meta<typeof CustomButton> = {
    title: "components/ui/workspace/ChannelButton",
    component: CustomButton,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-8 bg-[#2b2d31] flex items-center gap-4">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof CustomButton>;

export const Default: Story = {
    args: { label: "New", showIcon: true },
};

export const NoIcon: Story = {
    args: { label: "Add Channel", showIcon: false },
};

export const Custom: Story = {
    args: {
        label: "Upload",
        showIcon: false,
        bgColor: "bg-[#1264a3]",
        hoverColor: "hover:bg-[#0d4f8a]",
    },
};
