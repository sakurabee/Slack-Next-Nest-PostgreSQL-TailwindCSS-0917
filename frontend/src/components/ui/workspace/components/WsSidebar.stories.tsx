import type { Meta, StoryObj } from "@storybook/react";
import WsSidebar from "./WsSidebar";

const meta: Meta<typeof WsSidebar> = {
    title: "components/ui/workspace/WsSidebar",
    component: WsSidebar,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="h-screen flex">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof WsSidebar>;

export const Default: Story = {};
