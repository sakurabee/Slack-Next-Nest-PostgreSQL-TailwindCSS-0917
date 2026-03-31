import type { Meta, StoryObj } from "@storybook/react";
import { AuthProvider } from "@/providers/authProvider";
import CreateChannelModal from "./CreateChannelModal";

const meta: Meta<typeof CreateChannelModal> = {
  title: "components/ui/modal/CreateChannelModal",
  component: CreateChannelModal,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <AuthProvider>
        <div className="min-h-[480px] bg-[var(--purple,#3f0e40)] p-8">
          <Story />
        </div>
      </AuthProvider>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof CreateChannelModal>;

export const Open: Story = {
  args: {
    modal: true,
    onClose: () => {},
    onChannelCreated: async () => {},
  },
};

export const Closed: Story = {
  args: {
    modal: false,
    onClose: () => {},
  },
  render: (args) => (
    <div className="text-white text-sm">
      <p className="mb-4">Modal flag is false — nothing is rendered.</p>
      <CreateChannelModal {...args} />
    </div>
  ),
};
