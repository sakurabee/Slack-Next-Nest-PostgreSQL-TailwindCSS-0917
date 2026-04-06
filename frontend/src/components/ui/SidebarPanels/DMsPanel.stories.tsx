import type { Meta, StoryObj } from "@storybook/react";
import DMsPanel from "./DMsPanel";

const meta: Meta<typeof DMsPanel> = {
    title: "components/ui/sidebarPanels/DMsPanel",
    component: DMsPanel,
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
type Story = StoryObj<typeof DMsPanel>;

export const Default: Story = {};
