import type { Meta, StoryObj } from "@storybook/react";
import { NoData } from "./NoData";

const meta: Meta<typeof NoData> = {
  title: "components/ui/Admin/element/NoData",
  component: NoData,
  parameters: {
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof NoData>;

export const SlackSalesforceConnect: Story = {
  args: {
    img_url: "/images/admin/invitations.svg",
    emptyTitle: "Connect Slack with Salesforce orgs",
    emptyDesc:
      "When you connect Slack to Salesforce your team can view, edit and get notified about Salesforce records — right in Slack.",
    emptyDesc1:
      "Start by submitting a connection request to your Salesforce admin.",
    emptyButton:
      "channel",
  },
};

export const NoInvitations: Story = {
  args: {
    img_url: "/images/admin/invitations.svg",
    emptyTitle: "No Slack Connect invitations yet",
    emptyDesc:
      "When a member sends or receives a Slack Connect invitation, you'll see it here.",
  },
};

export const NoActiveAgents: Story = {
  args: {
    img_url: "/images/admin/activeAgents.svg",
    emptyTitle: "No active agents",
    emptyDesc:
      "Once you’ve installed agents, they’ll be listed here.",
    emptyLink: "Learn more",
  },
};