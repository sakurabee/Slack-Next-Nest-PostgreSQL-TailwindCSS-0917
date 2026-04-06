import type { Meta, StoryObj } from "@storybook/react";
import { SidebarNavItems } from "./SidebarNavItems";

const meta: Meta<typeof SidebarNavItems> = {
    title: "components/layout/chat/sidebar/SidebarNavItems",
    component: SidebarNavItems,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="w-64 bg-[#3f0e40] text-white p-2">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof SidebarNavItems>;

export const Default: Story = {};
