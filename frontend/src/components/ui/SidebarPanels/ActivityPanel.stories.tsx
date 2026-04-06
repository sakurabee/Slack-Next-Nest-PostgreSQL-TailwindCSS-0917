import type { Meta, StoryObj } from "@storybook/react";
import ActivityPanel from "./ActivityPanel";

const meta: Meta<typeof ActivityPanel> = {
    title: "components/ui/sidebarPanels/ActivityPanel",
    component: ActivityPanel,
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
type Story = StoryObj<typeof ActivityPanel>;

export const Default: Story = {};
