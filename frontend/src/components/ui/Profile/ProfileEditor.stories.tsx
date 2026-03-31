import type { Meta, StoryObj } from "@storybook/react";
import { AuthProvider } from "@/providers/authProvider";
import { ProfileEditor, type UserProfile } from "./ProfileEditor";

const defaultUser: UserProfile = {
  name: "John Doe",
  displayName: "1-JD",
  timeZone: "(UTC+09:00) Osaka, Sapporo, Tokyo",
};

const meta: Meta<typeof ProfileEditor> = {
  title: "components/ui/profile/ProfileEditor",
  component: ProfileEditor,
  tags: ["autodocs"],
  argTypes: {
    onClose: { action: "onClose" },
  },
  decorators: [
    (Story) => (
      <AuthProvider>
        <div className="min-h-[560px] bg-black/40 p-6 flex items-start justify-center">
          <Story />
        </div>
      </AuthProvider>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof ProfileEditor>;

export const Default: Story = {
  args: {
    user: defaultUser,
    onClose: () => {},
  },
};

export const WithCloseAlert: Story = {
  args: {
    user: defaultUser,
    onClose: () => {
      alert("Close clicked");
    },
  },
};
