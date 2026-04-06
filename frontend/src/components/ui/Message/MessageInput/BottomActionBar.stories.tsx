import type { Meta, StoryObj } from "@storybook/react";
import { BottomActionBar } from "./BottomActionBar";

const meta: Meta<typeof BottomActionBar> = {
    title: "components/ui/message/MessageInput/BottomActionBar",
    component: BottomActionBar,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="bg-white border border-gray-200 rounded-lg max-w-xl">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof BottomActionBar>;

export const CanSend: Story = {
    args: {
        canSend: true,
        onSend: () => { },
        onToggleToolbar: () => { },
        onEmojiInsert: () => { },
        onMentionOpen: () => { },
        onFileAttach: () => { },
        saveSelection: () => { },
    },
};

export const CannotSend: Story = {
    args: {
        ...CanSend.args,
        canSend: false,
    },
};
