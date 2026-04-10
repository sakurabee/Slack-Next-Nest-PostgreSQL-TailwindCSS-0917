import type { Meta, StoryObj } from "@storybook/react";
import { FormField, inputCls } from "./AdminUI";

const meta: Meta<typeof FormField> = {
  title: "Components/ui/admin/Element/Setting/FormField",
  component: FormField,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
  },
};
export default meta;

type Story = StoryObj<typeof FormField>;

export const OrganizationName: Story = {
  args: {
    label: "Organization name",
    children: <input type="text" className={inputCls} placeholder="Acme Corp" />,
  },
};
export const AddressLine: Story = {
  args: {
    label: "Address line 1",
    children: <input type="text" className={inputCls} placeholder="123 Main St" />,
  },
};
