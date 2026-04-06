import type { Meta, StoryObj } from "@storybook/react";
import { StepVisibility } from "./StepVisibility";

const meta: Meta<typeof StepVisibility> = {
    title: "components/ui/modal/CreateChannel/StepVisibility",
    component: StepVisibility,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-8 bg-white max-w-md">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof StepVisibility>;

export const Public: Story = {
    args: {
        visibility: "public",
        workspaceName: "Acme Corp",
        onChange: () => { },
    },
};

export const Private: Story = {
    args: {
        visibility: "private",
        workspaceName: "Acme Corp",
        onChange: () => { },
    },
};
