import type { Meta, StoryObj } from "@storybook/react";
import { DeleteConfirmDialog } from "./DeleteConfirmDialog";

const meta: Meta<typeof DeleteConfirmDialog> = {
    title: "components/ui/message/MessageItem/DeleteConfirmDialog",
    component: DeleteConfirmDialog,
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof DeleteConfirmDialog>;

export const Default: Story = {
    args: {
        avatarSrc: "/init-avatar.png",
        creator: "Alice",
        content: "Hey, are we still meeting at 3pm today?",
        onCancel: () => { },
        onConfirm: () => { },
    },
};

export const LongMessage: Story = {
    args: {
        avatarSrc: "/init-avatar.png",
        creator: "Bob",
        content:
            "This is a very long message that should be truncated in the dialog preview. It contains a lot of text to demonstrate how the component handles overflow and line clamping behavior.",
        onCancel: () => { },
        onConfirm: () => { },
    },
};
