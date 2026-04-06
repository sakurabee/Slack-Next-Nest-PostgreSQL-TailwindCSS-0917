import type { Meta, StoryObj } from "@storybook/react";
import { useRef } from "react";
import { MessageEditForm } from "./MessageEditForm";

const meta: Meta<typeof MessageEditForm> = {
    title: "components/ui/message/MessageItem/MessageEditForm",
    component: MessageEditForm,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-8 bg-white max-w-xl">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof MessageEditForm>;

export const Default: Story = {
    render: () => {
        const ref = useRef<HTMLTextAreaElement>(null);
        return (
            <MessageEditForm
                editContent="Hello, this is an editable message."
                onChange={() => { }}
                onSave={() => { }}
                onCancel={() => { }}
                editInputRef={ref}
            />
        );
    },
};

export const Empty: Story = {
    render: () => {
        const ref = useRef<HTMLTextAreaElement>(null);
        return (
            <MessageEditForm
                editContent=""
                onChange={() => { }}
                onSave={() => { }}
                onCancel={() => { }}
                editInputRef={ref}
            />
        );
    },
};
