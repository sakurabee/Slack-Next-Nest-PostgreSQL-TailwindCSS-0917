import type { Meta, StoryObj } from "@storybook/react";
import ImportExportHeader from "./ImportExportHeader";

const meta: Meta<typeof ImportExportHeader> = {
  title: "Components/ui/Admin/Element/ImportExportHeader",
  component: ImportExportHeader,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

type Story = StoryObj<typeof ImportExportHeader>;

// Default story: shows the header as in your component
export const Default: Story = {};

// Example: Centered in a page container
export const PagePreview: Story = {
  render: () => (
    <div className="p-6 bg-gray-50 min-h-screen flex justify-center">
      <div className="w-full max-w-3xl">
        <ImportExportHeader />
      </div>
    </div>
  ),
};

// Example: Compact version for admin panel
export const CompactPreview: Story = {
  render: () => (
    <div className="border-b p-4">
      <ImportExportHeader />
    </div>
  ),
};