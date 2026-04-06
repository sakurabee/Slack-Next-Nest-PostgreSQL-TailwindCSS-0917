import type { Meta, StoryObj } from "@storybook/react";
import { AvatarUpload } from "./AvatarUpload";

const meta: Meta<typeof AvatarUpload> = {
    title: "components/ui/profile/ProfileEditor/AvatarUpload",
    component: AvatarUpload,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-8 bg-white max-w-xs">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof AvatarUpload>;

export const Default: Story = {
    args: {
        preview: "/init-avatar.png",
        onFileChange: () => { },
        onRemove: () => { },
    },
};
