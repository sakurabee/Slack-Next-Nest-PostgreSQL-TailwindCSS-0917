import type { Meta, StoryObj } from "@storybook/react";
import { AdminTabShell } from "./AdminUI";
import { useState } from "react";

const meta: Meta<typeof AdminTabShell> = {
  title: "Components/ui/admin/Element/Setting/AdminTabShell",
  component: AdminTabShell,
  tags: ["autodocs"],
  argTypes: {
    onChange: { action: "tabChanged" },
  },
};
export default meta;

type Story = StoryObj<typeof AdminTabShell>;

export const BillingTabs: Story = {
  render: () => {
    const [tab, setTab] = useState("Overview");
    const tabs = ["Overview", "History", "Settings", "Contacts", "Member Changes", "Payment Methods"]
      .map((t) => ({ label: t, value: t }));
    return (
      <AdminTabShell tabs={tabs} active={tab} onChange={setTab} maxTabWidth="max-w-[130px]" contentPadding="px-8 py-4">
        <p className="text-sm text-gray-600">Active tab: <strong>{tab}</strong></p>
      </AdminTabShell>
    );
  },
};
export const AboutTabs: Story = {
  render: () => {
    const [tab, setTab] = useState("overview");
    const tabs = [
      { label: "Overview", value: "overview" },
      { label: "Admins & Owners", value: "admins" },
      { label: "Retention & Exports", value: "retention" },
    ];
    return (
      <AdminTabShell tabs={tabs} active={tab} onChange={setTab}>
        <p className="text-sm text-gray-600">Active tab: <strong>{tab}</strong></p>
      </AdminTabShell>
    );
  },
};
export const CustomizeTabs: Story = {
  render: () => {
    const [tab, setTab] = useState("emoji");
    const tabs = [
      { label: "Emoji", value: "emoji" },
      { label: "Automated Messages", value: "automated" },
      { label: "Workspace Icon", value: "icon" },
      { label: "Statuses", value: "statuses" },
      { label: "Channel Prefixes", value: "prefixes" },
    ];
    return (
      <AdminTabShell tabs={tabs} active={tab} onChange={setTab} maxTabWidth="max-w-[150px]">
        <p className="text-sm text-gray-600">Active tab: <strong>{tab}</strong></p>
      </AdminTabShell>
    );
  },
};
export const PermissionsTabs: Story = {
  render: () => {
    const [tab, setTab] = useState("settings");
    const tabs = [
      { label: "Settings", value: "settings" },
      { label: "Permissions", value: "permissions" },
      { label: "Authentication", value: "authentication" },
      { label: "Attachments", value: "attachments" },
    ];
    return (
      <AdminTabShell tabs={tabs} active={tab} onChange={setTab}>
        <p className="text-sm text-gray-600">Active tab: <strong>{tab}</strong></p>
      </AdminTabShell>
    );
  },
};
