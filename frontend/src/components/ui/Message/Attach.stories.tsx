import type { Meta, StoryObj } from "@storybook/react";
import Attach from "./Attach";

const meta: Meta<typeof Attach> = {
    title: "components/ui/Message/Attach",
    component: Attach,
    parameters: {
        layout: "centered",
    },
};

export default meta;

type Story = StoryObj<typeof Attach>;

export const Default: Story = {
    render: () => (
        <div className="flex items-end justify-center h-40 bg-white p-8">
            <Attach onUpload={(file) => alert(`Selected: ${file.name}`)} />
        </div>
    ),
};

export const InToolbar: Story = {
    render: () => (
        <div className="flex items-center gap-3 px-4 py-2 border border-gray-300 rounded-lg bg-white w-[500px]">
            <Attach onUpload={(file) => alert(`Selected: ${file.name}`)} />
            <span className="text-gray-400 text-sm">Message #channel</span>
        </div>
    ),
};

export const DarkBackground: Story = {
    render: () => (
        <div className="flex items-end justify-center h-40 bg-[#1a1d21] p-8">
            <Attach onUpload={(file) => alert(`Selected: ${file.name}`)} />
        </div>
    ),
};
