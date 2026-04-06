import type { Meta, StoryObj } from "@storybook/react";
import FeatureList from "./feature-list";

const meta: Meta<typeof FeatureList> = {
    title: "components/ui/workspace/FeatureList",
    component: FeatureList,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-6 bg-[#1a1d21] max-w-lg">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof FeatureList>;

export const Default: Story = {};
