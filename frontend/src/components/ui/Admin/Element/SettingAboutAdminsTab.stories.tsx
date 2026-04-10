import type { Meta, StoryObj } from "@storybook/react";
import { AboutAdminsTab } from "./AboutAdminsTab";

const meta: Meta<typeof AboutAdminsTab> = {
  title: "Components/ui/admin/Element/Setting/About/AdminsTab",
  component: AboutAdminsTab,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj<typeof AboutAdminsTab>;

export const Default: Story = {};
export const Searching: Story = {};
export const SortedByName: Story = {};
