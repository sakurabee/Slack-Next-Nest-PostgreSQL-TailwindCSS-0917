import type { Meta, StoryObj } from "@storybook/react";
import { useRef, useState } from "react";
import { ToolbarButton } from "./ToolbarButton";

const meta: Meta<typeof ToolbarButton> = {
    title: "components/ui/message/MessageActionToolbar/ToolbarButton",
    component: ToolbarButton,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-8 bg-white flex items-center gap-4">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof ToolbarButton>;

export const Default: Story = {
    render: () => {
        const [hovered, setHovered] = useState(false);
        const ref = useRef<HTMLButtonElement | null>(null);
        return (
            <ToolbarButton
                src="/images/MessageActionToolbar/emoji.svg"
                label="Add reaction"
                hovered={hovered}
                onHover={setHovered}
                onClick={() => { }}
                btnRef={(el) => { ref.current = el; }}
            />
        );
    },
};

export const Active: Story = {
    render: () => {
        const [hovered, setHovered] = useState(false);
        return (
            <ToolbarButton
                src="/images/MessageActionToolbar/bookmark.svg"
                label="Bookmark"
                isBookmarkActive
                hovered={hovered}
                onHover={setHovered}
                onClick={() => { }}
                btnRef={() => { }}
            />
        );
    },
};
