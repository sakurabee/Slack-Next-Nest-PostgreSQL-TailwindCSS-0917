import type { Meta, StoryObj } from "@storybook/react";
import Topvar from "./Topbar";

// 1. Meta configuration
const meta: Meta<typeof Topvar> = {
  title: "components/Layout/chat/Topvar",
  component: Topvar,
  tags: ['autodocs'],
};
export default meta;
// 2. Story type
type Story = StoryObj<typeof Topvar>;

// 3. Stories
export const Default: Story = {};