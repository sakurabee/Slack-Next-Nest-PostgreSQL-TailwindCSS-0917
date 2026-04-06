import type { Meta, StoryObj } from "@storybook/react";
import FeatureItem from "./feature-item";

const meta: Meta<typeof FeatureItem> = {
    title: "components/ui/workspace/FeatureItem",
    component: FeatureItem,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-4 bg-[#1a1d21] max-w-lg">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof FeatureItem>;

export const Collapsed: Story = {
    args: {
        title: "Unlimited message history",
        description: "Access your full message history with no limits.",
        isExpanded: false,
        checked: false,
        onToggle: () => { },
    },
};

export const Expanded: Story = {
    args: {
        title: "Unlimited message history",
        description: "Access your full message history with no limits.",
        isExpanded: true,
        checked: false,
        onToggle: () => { },
    },
};

export const Checked: Story = {
    args: {
        title: "Unlimited integrations",
        description: "Connect all your tools and services.",
        isExpanded: false,
        checked: true,
        onToggle: () => { },
    },
};

export const Premium: Story = {
    args: {
        title: "AI-powered features",
        description: "Supercharge your workflow with AI.",
        isExpanded: true,
        checked: false,
        isPremium: true,
        onToggle: () => { },
    },
};
