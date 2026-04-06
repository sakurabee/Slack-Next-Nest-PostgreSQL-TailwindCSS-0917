import type { Meta, StoryObj } from "@storybook/react";
import WorkspaceNameStep from "./WorkspaceNameStep";

const meta: Meta<typeof WorkspaceNameStep> = {
    title: "components/ui/workspace/WorkspaceNameStep",
    component: WorkspaceNameStep,
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof WorkspaceNameStep>;

export const Default: Story = {};
