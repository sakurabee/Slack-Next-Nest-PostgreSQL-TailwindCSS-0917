import type { Meta, StoryObj } from "@storybook/react";
import Footer from "./Footer";

const meta: Meta<typeof Footer> = {
    title: "components/ui/workspace/Footer",
    component: Footer,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="max-w-sm border border-gray-200 rounded-b-xl overflow-hidden">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof Footer>;

export const Default: Story = {};
