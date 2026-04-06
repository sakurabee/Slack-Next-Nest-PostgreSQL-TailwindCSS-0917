import type { Meta, StoryObj } from "@storybook/react";
import Header from "./Header";

const meta: Meta<typeof Header> = {
    title: "components/ui/workspace/Header",
    component: Header,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="bg-[#3b0f3c] max-w-sm">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof Header>;

export const Default: Story = {};
