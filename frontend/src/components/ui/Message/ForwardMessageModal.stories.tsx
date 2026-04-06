import type { Meta, StoryObj } from "@storybook/react";
import ForwardMessageModal from "./ForwardMessageModal";

const meta: Meta<typeof ForwardMessageModal> = {
    title: "components/ui/message/ForwardMessageModal",
    component: ForwardMessageModal,
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof ForwardMessageModal>;

export const Open: Story = {
    args: {
        open: true,
        onClose: () => { },
        messageContent: "Hey team, the deployment is ready for review!",
        senderName: "Alice Smith",
    },
};

export const Closed: Story = {
    args: {
        open: false,
        onClose: () => { },
        messageContent: "Hey team, the deployment is ready for review!",
        senderName: "Alice Smith",
    },
};
