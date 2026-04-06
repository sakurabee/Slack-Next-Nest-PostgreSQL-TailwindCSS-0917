import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./button";

const meta: Meta<typeof Button> = {
    title: "components/ui/workspace/Button",
    component: Button,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-8 bg-white flex items-center gap-4">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
    args: { children: "Click me", variant: "default" },
};

export const Destructive: Story = {
    args: { children: "Delete", variant: "destructive" },
};

export const Outline: Story = {
    args: { children: "Outline", variant: "outline" },
};

export const Ghost: Story = {
    args: { children: "Ghost", variant: "ghost" },
};

export const Small: Story = {
    args: { children: "Small", size: "sm" },
};

export const Large: Story = {
    args: { children: "Large", size: "lg" },
};
