import type { Meta, StoryObj } from "@storybook/react";
import { EmoticonBadges } from "./EmoticonBadges";

const meta: Meta<typeof EmoticonBadges> = {
    title: "components/ui/message/MessageItem/EmoticonBadges",
    component: EmoticonBadges,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-8 bg-white">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof EmoticonBadges>;

export const Default: Story = {
    args: {
        messageId: 1,
        groupedEmoticons: [
            { code: 201, count: 3, users: [1, 2, 3], names: ["Alice", "Bob", "Carol"] },
            { code: 202, count: 1, users: [4], names: ["Dave"] },
        ],
        onReactionClick: () => { },
    },
};

export const Empty: Story = {
    args: {
        messageId: 2,
        groupedEmoticons: [],
        onReactionClick: () => { },
    },
};

export const ManyReactions: Story = {
    args: {
        messageId: 3,
        groupedEmoticons: [
            { code: 201, count: 5, users: [1, 2, 3, 4, 5], names: ["Alice", "Bob", "Carol", "Dave", "Eve"] },
            { code: 202, count: 2, users: [6, 7], names: ["Frank", "Grace"] },
            { code: 203, count: 1, users: [8], names: ["Heidi"] },
        ],
        onReactionClick: () => { },
    },
};
