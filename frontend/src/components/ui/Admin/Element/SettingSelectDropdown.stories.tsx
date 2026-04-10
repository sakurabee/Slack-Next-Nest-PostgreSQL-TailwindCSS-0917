import type { Meta, StoryObj } from "@storybook/react";
import { SelectDropdown } from "./AdminUI";

const meta: Meta<typeof SelectDropdown> = {
  title: "Components/ui/admin/Element/Setting/SelectDropdown",
  component: SelectDropdown,
  tags: ["autodocs"],
  argTypes: {
    onChange: { action: "changed" },
  },
};
export default meta;

type Story = StoryObj<typeof SelectDropdown>;

export const DeprecationPicker: Story = {
  args: {
    value: "classic-apps",
    groups: [
      {
        groupLabel: "Deprecations",
        options: [
          { value: "legacy-bot",   label: "Legacy Custom Bot Deprecation" },
          { value: "classic-apps", label: "Classic Apps Deprecation" },
          { value: "files-upload", label: "files.upload API Deprecation" },
        ],
      },
    ],
  },
};
export const AppTypePicker: Story = {
  args: {
    value: "all",
    groups: [
      {
        groupLabel: "App Type",
        options: [
          { value: "all",       label: "All Types" },
          { value: "internal",  label: "Internal Apps" },
          { value: "custom",    label: "Custom Integrations" },
          { value: "tester",    label: "Tester Tokens - legacy" },
        ],
      },
    ],
  },
};
