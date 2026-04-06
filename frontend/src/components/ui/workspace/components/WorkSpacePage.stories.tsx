import type { Meta, StoryObj } from "@storybook/react";
import WorkspacePage from "./WorkSpacePage";

const meta: Meta<typeof WorkspacePage> = {
    title: "components/ui/workspace/WorkSpacePage",
    component: WorkspacePage,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="bg-[#3a103e] min-h-screen flex justify-center items-start pt-8">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof WorkspacePage>;

export const Default: Story = {};
