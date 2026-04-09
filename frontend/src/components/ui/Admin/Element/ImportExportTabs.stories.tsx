import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import ImportExportTabs from "./ImportExportTabs";

const meta: Meta<typeof ImportExportTabs> = {
  title: "Components/ui/Admin/Element/ImportExportTabs",
  component: ImportExportTabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof ImportExportTabs>;

// Default story with live state
export const Default: Story = {
  render: () => {
    // Use local state inside Storybook for interactive demo
    const [activeTab, setActiveTab] = useState("import");

    return <ImportExportTabs activeTab={activeTab} setActiveTab={setActiveTab} />;
  },
};

// Example: Tabs inside a page container
export const PagePreview: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("export");

    return (
      <div className="p-6 bg-gray-50 min-h-screen flex justify-center">
        <div className="w-full max-w-md">
          <ImportExportTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      </div>
    );
  },
};