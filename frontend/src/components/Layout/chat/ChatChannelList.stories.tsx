import type { Meta, StoryObj } from "@storybook/react";
import ChatChannelList from "./ChatChannelList";

const meta: Meta<typeof ChatChannelList> = {
    title: "components/layout/chat/ChatChannelList",
    component: ChatChannelList,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="w-64 bg-[#3f0e40] text-white p-2 text-sm">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof ChatChannelList>;

export const Default: Story = {
    args: {
        setOpen: () => { },
    },
};
