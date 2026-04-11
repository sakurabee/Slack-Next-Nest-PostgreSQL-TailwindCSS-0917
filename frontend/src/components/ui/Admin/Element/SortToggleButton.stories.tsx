import type { Meta, StoryObj } from "@storybook/react"
import SortToggleButton from "./SortToggleButton"

const meta: Meta<typeof SortToggleButton> = {
  title: "Components/ui/admin/Element/SortToggleButton",
  component: SortToggleButton,
}

export default meta

type Story = StoryObj<typeof SortToggleButton>

export const Default: Story = {
  args: {
    label: "Connection status",
  },
}