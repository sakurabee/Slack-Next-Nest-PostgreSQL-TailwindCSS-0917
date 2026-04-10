import type { Meta, StoryObj } from "@storybook/react";
import { RetentionItem } from "./AdminUI";

const meta: Meta<typeof RetentionItem> = {
  title: "Components/ui/admin/Element/Setting/RetentionItem",
  component: RetentionItem,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text" },
    body: { control: "text" },
  },
};
export default meta;

type Story = StoryObj<typeof RetentionItem>;

export const Messages: Story = {
  args: {
    title: "Messages",
    body: "Messages are kept for 365 days. Edit history and messages deleted by people or apps are also saved for 365 days.",
  },
};
export const Files: Story = {
  args: {
    title: "Files",
    body: "Files are kept for 365 days. Files deleted by people or apps are also saved for 365 days.",
  },
};
export const CanvasesAndLists: Story = {
  args: {
    title: "Canvases and lists",
    body: "Canvases and lists are kept for 365 days. Canvases and lists deleted by people or apps are also saved for 365 days.",
  },
};
export const Group: Story = {
  render: () => (
    <div className="border-l-2 border-gray-300 pl-4 space-y-4 w-96">
      <RetentionItem title="Messages" body="Messages are kept for 365 days." />
      <RetentionItem title="Files" body="Files are kept for 365 days." />
      <RetentionItem title="Canvases and lists" body="Canvases and lists are kept for 365 days." />
    </div>
  ),
};
