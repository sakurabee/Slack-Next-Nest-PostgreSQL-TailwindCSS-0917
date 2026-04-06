import type { Meta, StoryObj } from "@storybook/react";
import ThreadPreviewBar from "./ThreadPreviewBar";

const meta: Meta<typeof ThreadPreviewBar> = {
    title: "components/ui/message/ThreadPreviewBar",
    component: ThreadPreviewBar,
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
type Story = StoryObj<typeof ThreadPreviewBar>;

export const SingleReply: Story = {
    args: {
        preview: {
            reply_count: 1,
            latest_reply_at: new Date().toISOString(),
            participants: [{ id: 1, name: "Alice", avatar: null }],
        },
        onClick: () => { },
    },
};

export const MultipleReplies: Story = {
    args: {
        preview: {
            reply_count: 5,
            latest_reply_at: new Date(Date.now() - 3600000).toISOString(),
            participants: [
                { id: 1, name: "Alice", avatar: null },
                { id: 2, name: "Bob", avatar: null },
                { id: 3, name: "Carol", avatar: null },
            ],
        },
        onClick: () => { },
    },
};

export const NoReplies: Story = {
    args: {
        preview: {
            reply_count: 0,
            latest_reply_at: null,
            participants: [],
        },
        onClick: () => { },
    },
};
