import type { Meta, StoryObj } from "@storybook/react"; // Storybook typing
import { ProfilePanel, UserProfile } from "./ProfilePanel"; // Component import

// Mock user data for stories
const mockUser: UserProfile = {
  name: "handsome1",
  name1: "3-KJR",
  avatar: "/images/profilePanel/user.png",
  email: "handsome19990409@hotmail.com",
  status: "offline",
  lastSeen: "9:06 PM (yesterday) local time",
};

// Story metadata (controls Storybook panel)
const meta: Meta<typeof ProfilePanel> = {
  title: "components/ui/profile/ProfilePanel", // Story path in UI
  component: ProfilePanel, // Target component
  tags: ["autodocs"], // Enables auto documentation
};

export default meta;

// Define story type
type Story = StoryObj<typeof ProfilePanel>;

// Default story
export const Default: Story = {
  args: {
    user: mockUser,
    onClose: () => {},
    onEditProfile: () => {},
  },
};

export const Offline: Story = {
  args: {
    user: {
      ...mockUser,
      status: "offline",
    },
    onClose: () => {},
    onEditProfile: () => {},
  },
};