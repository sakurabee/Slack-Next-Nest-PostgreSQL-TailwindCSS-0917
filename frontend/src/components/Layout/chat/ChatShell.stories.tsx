import type { Meta, StoryObj } from "@storybook/react";
import ChatShell from "./ChatShell";

const meta: Meta<typeof ChatShell> = {
    title: "components/layout/chat/ChatShell",
    component: ChatShell,
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
    decorators: [
        (Story) => (
            <div className="h-screen">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof ChatShell>;

export const Default: Story = {
    args: {
        sidebar: (
            <div className="h-full bg-[#3f0e40] text-white p-4 text-sm">
                Sidebar content
            </div>
        ),
        main: (
            <div className="h-full bg-white p-4 text-sm text-gray-700">
                Main content area
            </div>
        ),
        thread: (
            <div className="h-full bg-gray-50 p-4 text-sm text-gray-700">
                Thread panel
            </div>
        ),
    },
};
