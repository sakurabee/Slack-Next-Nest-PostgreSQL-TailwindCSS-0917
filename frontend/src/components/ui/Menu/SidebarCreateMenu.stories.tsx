import type { Meta, StoryObj } from "@storybook/react";
import SidebarCreateMenu from "./SidebarCreateMenu";

const meta: Meta<typeof SidebarCreateMenu> = {
  title: "components/ui/menu/SidebarCreateMenu",
  component: SidebarCreateMenu,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

type Story = StoryObj<typeof SidebarCreateMenu>;

export const Default: Story = {
  render: () => (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <SidebarCreateMenu />
    </div>
  ),
};

export const SlackBackground: Story = {
  render: () => (
    <div className="flex items-center justify-center h-screen bg-[#4a154b]">
      <SidebarCreateMenu />
    </div>
  ),
};

export const SidebarLayout: Story = {
  render: () => (
    <div className="flex h-screen">
      
      <div className="w-[260px] bg-[#4a154b] p-4 relative">
        <div className="absolute top-16 left-4">
          <SidebarCreateMenu />
        </div>
      </div>

      <div className="flex-1 bg-[#1a1d21]" />
    </div>
  ),
};