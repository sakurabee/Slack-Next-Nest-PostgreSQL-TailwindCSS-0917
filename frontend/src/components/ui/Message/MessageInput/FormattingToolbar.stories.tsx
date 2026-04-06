import type { Meta, StoryObj } from "@storybook/react";
import { FormattingToolbar } from "./FormattingToolbar";

const meta: Meta<typeof FormattingToolbar> = {
    title: "components/ui/message/MessageInput/FormattingToolbar",
    component: FormattingToolbar,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-8 bg-white max-w-xl">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof FormattingToolbar>;

export const Focused: Story = {
    args: { isEditorFocused: true },
};

export const Unfocused: Story = {
    args: { isEditorFocused: false },
};
