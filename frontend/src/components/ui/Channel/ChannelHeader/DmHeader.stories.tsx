import type { Meta, StoryObj } from "@storybook/react";
import { DmHeader } from "./DmHeader";

const meta: Meta<typeof DmHeader> = {
    title: "components/ui/channel/ChannelHeader/DmHeader",
    component: DmHeader,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-4 bg-white border-b border-gray-200">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof DmHeader>;

export const Online: Story = {
    args: {
        peer: { avatar: null, status: "online", display_name: "Alice Smith", name: "alice" },
        title: "Alice Smith",
    },
};

export const Away: Story = {
    args: {
        peer: { avatar: null, status: "away", display_name: "Bob Jones", name: "bob" },
        title: "Bob Jones",
    },
};

export const Offline: Story = {
    args: {
        peer: { avatar: null, status: "offline", display_name: "Carol White", name: "carol" },
        title: "Carol White",
    },
};

export const NoPeer: Story = {
    args: {
        peer: null,
        title: "Unknown User",
    },
};
