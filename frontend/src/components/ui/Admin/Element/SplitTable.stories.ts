import type { Meta, StoryObj } from "@storybook/react";
import { SplitTable, TableData } from "./SplitTable";

const meta: Meta<typeof SplitTable> = {
  title: "components/ui/admin/element/SplitTable",
  component: SplitTable,
};

export default meta;

type Story = StoryObj<typeof SplitTable>;

const mockData: TableData = {
  left: Array.from({ length: 15 }).map((_, i) => ({
    id: `user-${i}`,
    name: `User ${i}`,
  })),
  right: Array.from({ length: 15 }).map((_, i) => ({
    id: `UOARD${i}XYZ`,
    email: `user${i}@gmail.com`,
    role: i === 0 ? "Primary Workspace Owner" : "Member",
    status: "Active",
    auth: "Default",
    joined: `2024-01-${(i + 1).toString().padStart(2, "0")}`,
  })),
};

export const Default: Story = {
  args: {
    data: mockData,
  },
};

// export const WithScroll: Story = {
//   args: {
//     data: mockData,
//   },
//   decorators: [
//     (Story) => (
//       <div style={{ width: "800px" }}>
//         <Story />
//       </div>
//     ),
//   ],
// };