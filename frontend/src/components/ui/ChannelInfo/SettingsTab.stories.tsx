import type { Meta, StoryObj } from "@storybook/react";
import { SettingsTab } from "./SettingsTab";

const meta: Meta<typeof SettingsTab> = {
    title: "components/ui/channelInfo/SettingsTab",
    component: SettingsTab,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-6 bg-gray-50 max-w-lg">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof SettingsTab>;

export const AsManager: Story = {
    args: {
        isManager: true,
        settingsMsg: "",
        newName: "",
        setNewName: () => { },
        renameLoading: false,
        renameError: "",
        deleteLoading: false,
        clearLoading: false,
        onRename: () => { },
        onDelete: () => { },
        onClear: () => { },
    },
};

export const NotManager: Story = {
    args: {
        ...AsManager.args,
        isManager: false,
    },
};

export const WithSuccess: Story = {
    args: {
        ...AsManager.args,
        settingsMsg: "Channel renamed successfully.",
    },
};
