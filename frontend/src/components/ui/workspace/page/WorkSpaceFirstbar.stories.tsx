import type { Meta, StoryObj } from "@storybook/react";
import WorkSpaceFirstbar from "./WorkSpaceFirstbar";

const meta: Meta<typeof WorkSpaceFirstbar> = {
    title: "components/ui/workspace/page/WorkSpaceFirstbar",
    component: WorkSpaceFirstbar,
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof WorkSpaceFirstbar>;

export const Default: Story = {};
