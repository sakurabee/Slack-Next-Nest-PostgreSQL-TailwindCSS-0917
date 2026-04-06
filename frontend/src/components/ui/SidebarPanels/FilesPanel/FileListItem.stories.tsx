import type { Meta, StoryObj } from "@storybook/react";
import { FileListItem } from "./FileListItem";

const formatTime = (d: string) =>
    new Date(d).toLocaleDateString([], { month: "short", day: "numeric" });

const meta: Meta<typeof FileListItem> = {
    title: "components/ui/sidebarPanels/FilesPanel/FileListItem",
    component: FileListItem,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="bg-white max-w-xl border border-gray-200 rounded">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof FileListItem>;

export const PdfFile: Story = {
    args: {
        file: {
            id: 1,
            name: "project-brief.pdf",
            mime_type: "application/pdf",
            url: "/files/doc.pdf",
            creator_name: "Alice Smith",
            channel_name: "general",
            is_dm: false,
            created_at: new Date().toISOString(),
        },
        formatTime,
        onClick: () => { },
    },
};

export const ImageFile: Story = {
    args: {
        file: {
            id: 2,
            name: "screenshot.png",
            mime_type: "image/png",
            url: "https://picsum.photos/200/150",
            creator_name: "Bob Jones",
            channel_name: "design",
            is_dm: false,
            created_at: new Date(Date.now() - 86400000).toISOString(),
        },
        formatTime,
        onClick: () => { },
    },
};

export const DmFile: Story = {
    args: {
        file: {
            id: 3,
            name: "budget.xlsx",
            mime_type: "application/vnd.ms-excel",
            url: "/files/budget.xlsx",
            creator_name: "Carol White",
            channel_name: "Carol White",
            is_dm: true,
            created_at: new Date(Date.now() - 172800000).toISOString(),
        },
        formatTime,
        onClick: () => { },
    },
};
