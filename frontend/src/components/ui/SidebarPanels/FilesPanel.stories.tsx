import type { Meta, StoryObj } from "@storybook/react";
import FilesPanel from "./FilesPanel";

const meta: Meta<typeof FilesPanel> = {
    title: "components/ui/sidebarPanels/FilesPanel",
    component: FilesPanel,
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
type Story = StoryObj<typeof FilesPanel>;

export const Default: Story = {};
