import type { Meta, StoryObj } from "@storybook/react";
import { FileAttachment } from "./FileAttachment";

const meta: Meta<typeof FileAttachment> = {
    title: "components/ui/message/MessageItem/FileAttachment",
    component: FileAttachment,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-8 bg-white max-w-md">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof FileAttachment>;

export const ImageFile: Story = {
    args: {
        file: {
            id: 1,
            message_id: 1,
            url: "https://picsum.photos/400/300",
            name: "screenshot.png",
            mime_type: "image/png",
        },
    },
};

export const PdfFile: Story = {
    args: {
        file: {
            id: 2,
            message_id: 1,
            url: "/files/document.pdf",
            name: "project-brief.pdf",
            mime_type: "application/pdf",
        },
    },
};

export const ZipFile: Story = {
    args: {
        file: {
            id: 3,
            message_id: 1,
            url: "/files/archive.zip",
            name: "source-code.zip",
            mime_type: "application/zip",
        },
    },
};
