import type { Meta, StoryObj } from "@storybook/react";
import DirectoriesHeader from "./DirectoriesHeader";

// 1. Meta configuration
const meta: Meta<typeof DirectoriesHeader> = {
  title: "components/ui/DirectoriesHeader",
  component: DirectoriesHeader,
  tags: ['autodocs'],
};
export default meta;
// 2. Story type
type Story = StoryObj<typeof DirectoriesHeader>;

// 3. Stories
export const Default: Story = {};