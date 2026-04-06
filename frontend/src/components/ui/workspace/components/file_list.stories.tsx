import type { Meta, StoryObj } from "@storybook/react";
import FileItem from "./file_list";

const meta: Meta<typeof FileItem> = {
    title: "components/ui/workspace/FileItem",
    component: FileItem,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="bg-[#1a1d21] max-w-xl">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof FileItem>;

export const Default: Story = {
    args: {
        title: "project-brief.pdf",
        user: "Alice Smith",
        meta: "Shared in #general",
    },
};

export const WithAvatar: Story = {
    args: {
        title: "design-mockup.fig",
        user: "Bob Jones",
        meta: "2 days ago",
        avatarUrl: "https://i.pravatar.cc/40?img=2",
    },
};

export const Active: Story = {
    args: {
        title: "budget-2024.xlsx",
        user: "Carol White",
        meta: "Yesterday",
        active: true,
    },
};
