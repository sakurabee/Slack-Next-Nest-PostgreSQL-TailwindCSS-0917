import type { Meta, StoryObj } from "@storybook/react";
import Tabs from "./Tabs";

const meta: Meta<typeof Tabs> = {
    title: "components/ui/workspace/Tabs",
    component: Tabs,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="bg-white max-w-sm border border-gray-200 rounded-t-xl overflow-hidden">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
    args: {
        pageNav: () => { },
    },
};
