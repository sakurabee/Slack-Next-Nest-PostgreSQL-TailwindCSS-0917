import type { Meta, StoryObj } from "@storybook/react";
import ChannelOverview from "./ChannelOverview";
import { ChannelProvider } from "@/providers/channelProvider"; 
import { AuthProvider } from "@/providers/authProvider";// adjust path if needed

const meta: Meta<typeof ChannelOverview> = {
    title: "components/ui/channel/ChannelOverview",
    component: ChannelOverview,
    parameters: {
        layout: "fullscreen",
    },
    decorators: [
        (Story) => (
            <AuthProvider>
                <ChannelProvider>
                    <Story />
                </ChannelProvider>
            </AuthProvider>
        ),
    ],
};

export default meta;

type Story = StoryObj<typeof ChannelOverview>;

export const Default: Story = {};