import type { Meta, StoryObj } from "@storybook/react";
import { StepName } from "./StepName";

const meta: Meta<typeof StepName> = {
    title: "components/ui/modal/CreateChannel/StepName",
    component: StepName,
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
type Story = StoryObj<typeof StepName>;

export const Empty: Story = {
    args: {
        name: "",
        slug: "",
        isDuplicate: false,
        createError: null,
        maxLength: 80,
        onChange: () => { },
    },
};

export const WithValue: Story = {
    args: {
        name: "general",
        slug: "general",
        isDuplicate: false,
        createError: null,
        maxLength: 80,
        onChange: () => { },
    },
};

export const DuplicateName: Story = {
    args: {
        name: "general",
        slug: "general",
        isDuplicate: true,
        createError: null,
        maxLength: 80,
        onChange: () => { },
    },
};
