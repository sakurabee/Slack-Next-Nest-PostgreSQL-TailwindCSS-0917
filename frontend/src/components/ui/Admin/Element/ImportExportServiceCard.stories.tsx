import type { Meta, StoryObj } from "@storybook/react";
import ImportExportServiceCard from "./ImportExportServiceCard";

// Metadata for Storybook
const meta: Meta<typeof ImportExportServiceCard> = {
  title: "Components/ui/Admin/Element/ImportExportServiceCard",
  component: ImportExportServiceCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    title: "Slack",
    description: "Import messages, files, and accounts from Slack into JeailDocker.",
    icon: "⬆️",
  },
  argTypes: {
    title: { control: "text", description: "Service title" },
    description: { control: "text", description: "Service description" },
    icon: { control: "text", description: "Service icon (emoji or SVG)" },
  },
};

export default meta;

type Story = StoryObj<typeof ImportExportServiceCard>;

// Default story
export const Default: Story = {};

// Multiple cards (dashboard style)
export const MultipleServices: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <ImportExportServiceCard
        title="Slack"
        description="Import messages, files, and accounts from Slack."
        icon="💬"
      />
      <ImportExportServiceCard
        title="Google Drive"
        description="Import files and folders from Google Drive."
        icon="📁"
      />
      <ImportExportServiceCard
        title="Dropbox"
        description="Import files and shared folders from Dropbox."
        icon="🗂️"
      />
    </div>
  ),
};

// Highlight hover effect demonstration
export const HoverDemo: Story = {
  render: () => (
    <div className="p-6 bg-gray-50 flex justify-center">
      <ImportExportServiceCard
        title="Slack"
        description="Hover to see background transition effect."
        icon="💬"
      />
    </div>
  ),
};