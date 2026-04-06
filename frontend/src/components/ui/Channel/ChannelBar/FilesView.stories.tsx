import type { Meta, StoryObj } from "@storybook/react";
import { FilesView, FilesPreview } from "./FilesView";

const mockImages = [
    { url: "https://picsum.photos/200/150?random=1", name: "screenshot1.png", mime: "image/png" },
    { url: "https://picsum.photos/200/150?random=2", name: "screenshot2.jpg", mime: "image/jpeg" },
];

const mockFiles = [
    { url: "/files/doc.pdf", name: "project-brief.pdf", mime: "application/pdf" },
    { url: "/files/sheet.xlsx", name: "budget.xlsx", mime: "application/vnd.ms-excel" },
];

const meta: Meta<typeof FilesView> = {
    title: "components/ui/channel/ChannelBar/FilesView",
    component: FilesView,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="w-[600px] h-[500px] border border-gray-200">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof FilesView>;

export const WithFiles: Story = {
    args: {
        images: mockImages,
        others: mockFiles,
    },
};

export const Empty: Story = {
    args: {
        images: [],
        others: [],
    },
};

export const ImagesOnly: Story = {
    args: {
        images: mockImages,
        others: [],
    },
};

export const Preview: StoryObj<typeof FilesPreview> = {
    render: () => <FilesPreview images={mockImages} />,
};
