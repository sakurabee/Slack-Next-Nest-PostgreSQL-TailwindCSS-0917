import type { Meta, StoryObj } from "@storybook/react";
import { AuthProvider } from "@/providers/authProvider";
import MenuItems from "./MenuItems";

const meta: Meta<typeof MenuItems> = {
  title: "components/ui/menu/MenuItems",
  component: MenuItems,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <AuthProvider>
        <div className="min-h-[320px] bg-gray-100 p-8 flex justify-center">
          <Story />
        </div>
      </AuthProvider>
    ),
  ],
};

export default meta;


type Story = StoryObj<typeof MenuItems>;

export const Default: Story = {
  args: {
    onClose: () => {},
    onProfile: () => {},
  },
};