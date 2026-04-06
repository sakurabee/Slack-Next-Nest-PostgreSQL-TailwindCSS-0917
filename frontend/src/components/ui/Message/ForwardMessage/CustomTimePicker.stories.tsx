import type { Meta, StoryObj } from "@storybook/react";
import { CustomTimePicker } from "./CustomTimePicker";

const meta: Meta<typeof CustomTimePicker> = {
    title: "components/ui/message/ForwardMessage/CustomTimePicker",
    component: CustomTimePicker,
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof CustomTimePicker>;

export const Default: Story = {
    args: {
        customDate: new Date().toISOString().slice(0, 10),
        customTime: "17:00",
        onDateChange: () => { },
        onTimeChange: () => { },
        onConfirm: () => { },
        onCancel: () => { },
    },
};
