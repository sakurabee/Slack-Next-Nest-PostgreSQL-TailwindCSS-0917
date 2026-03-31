import type { Meta, StoryObj } from "@storybook/react"; // Storybook typing

import InvitationEmptyState from "./InvitationEmptyState"; // Component import

// Storybook metadata
const meta: Meta<typeof InvitationEmptyState> = {
  title: "components/ui/invitations", // Story grouping
  component: InvitationEmptyState, // Component reference
  parameters: {
    layout: "fullscreen", // Fullscreen preview
  },
};

export default meta; // Export meta

type Story = StoryObj<typeof InvitationEmptyState>; // Story typing

// Default story
export const Default: Story = {
  args: {
    title: "Track your invitations", // Default title
    description: "You'll see the status of invitations you've sent and received here.", // Default description
    contactHref: "#", // Demo link
  },
};

// Variation: No description
export const NoDescription: Story = {
  args: {
    title: "No invitations yet",
    description: "",
    contactHref: "#",
  },
};

// Variation: Long text (UI stress test)
export const LongContent: Story = {
  args: {
    title: "Manage all your invitations in one place with full visibility",
    description:
      "This section allows you to track, review, and manage all invitations you have sent or received across different channels. Stay organized and never miss an update.",
    contactHref: "#",
  },
};

// Variation: No link
export const NoLink: Story = {
  args: {
    title: "No connections found",
    description: "Start inviting people to collaborate with you.",
    contactHref: undefined,
  },
};

// Variation: Custom CTA link
export const CustomLink: Story = {
  args: {
    title: "Invite your team",
    description: "Send invitations to start collaborating.",
    contactHref: "/invite",
  },
};