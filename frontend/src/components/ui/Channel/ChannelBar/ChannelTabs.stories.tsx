import type { Meta, StoryObj } from "@storybook/react";
import { Tabs } from "./Taps";
import { TabsTrigger } from "./TapsTrigger";
import { TabsContent } from "./TapsContent";

function TabsDemo() {
  return (
    <div className="min-w-[320px] rounded-lg bg-[#1a1d21] p-4 text-gray-200">
      <Tabs defaultValue="messages">
        <div className="flex gap-1 border-b border-gray-700 pb-1">
          <TabsTrigger value="messages">Messages</TabsTrigger>
          <TabsTrigger value="files">Files</TabsTrigger>
          <TabsTrigger value="pins">Pins</TabsTrigger>
        </div>
        <TabsContent value="messages">
          <p className="text-sm text-gray-400">Channel messages tab content.</p>
        </TabsContent>
        <TabsContent value="files">
          <p className="text-sm text-gray-400">Shared files would appear here.</p>
        </TabsContent>
        <TabsContent value="pins">
          <p className="text-sm text-gray-400">Pinned items would appear here.</p>
        </TabsContent>
      </Tabs>
    </div>
  );
}

const meta: Meta<typeof TabsDemo> = {
  title: "components/ui/channel/ChannelBar/Tabs",
  component: TabsDemo,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
};

export default meta;

type Story = StoryObj<typeof TabsDemo>;

export const Default: Story = {
  render: () => <TabsDemo />,
};
