import type { Meta, StoryObj } from "@storybook/react";
import { AboutOverviewTab } from "./AboutOverviewTab";

const meta: Meta<typeof AboutOverviewTab> = {
  title: "Components/ui/admin/Element/Setting/About/OverviewTab",
  component: AboutOverviewTab,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj<typeof AboutOverviewTab>;

export const Default: Story = {};
