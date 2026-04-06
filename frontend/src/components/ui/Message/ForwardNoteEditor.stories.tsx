import type { Meta, StoryObj } from "@storybook/react";
import ForwardNoteEditor from "./ForwardNoteEditor";

const meta: Meta<typeof ForwardNoteEditor> = {
    title: "components/ui/message/ForwardNoteEditor",
    component: ForwardNoteEditor,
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
type Story = StoryObj<typeof ForwardNoteEditor>;

export const Default: Story = {
    args: {
        placeholder: "Add a message, if you'd like.",
        onChange: () => { },
    },
};

export const WithInitialValue: Story = {
    args: {
        initialValue: "Check this out!",
        onChange: () => { },
    },
};
