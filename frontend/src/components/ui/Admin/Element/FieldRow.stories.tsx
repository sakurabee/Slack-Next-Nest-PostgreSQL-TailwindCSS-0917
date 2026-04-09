import type { Meta, StoryObj } from "@storybook/react";
import FieldRow from "./FieldRow";

const meta: Meta<typeof FieldRow> = {
  title: "Components/ui/admin/Element/FieldRow",
  component: FieldRow,
  parameters: {
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof FieldRow>;

// Default field with user edit capability, toggle OFF
export const Default: Story = {
  args: {
    label: "Name",
    status: false,
    img_src: "/images/MessageInput/Aa.svg", // Example icon path
    type: "Short Text",
    API: "edit",
    fieldId: "",
    editDelete: "",
    checked: "false",
  },
};

// API-connected field with Field ID visible
export const APIField: Story = {
  args: {
    label: "Organization",
    status: true,
    img_src: "/images/MessageInput/Aa.svg",
    type: "Short Text",
    API: "api",
    fieldId: "org_12345",
    editDelete: "",
    checked: "true",
  },
};

// Field with Delete action button
export const WithDelete: Story = {
  args: {
    label: "Phone",
    status: false,
    img_src: "/images/MessageInput/Aa.svg",
    type: "Short Text",
    API: "edit",
    fieldId: "",
    editDelete: "delete",
    checked: "false",
  },
};

// Field with Edit action button
export const WithEdit: Story = {
  args: {
    label: "Email Address",
    status: true,
    img_src: "/images/MessageInput/Aa.svg",
    type: "Email",
    API: "edit",
    fieldId: "",
    editDelete: "edit",
    checked: "true",
  },
};

// Date field with disabled toggle
export const DateField: Story = {
  args: {
    label: "Start Date",
    status: false,
    img_src: "/images/MessageInput/Aa.svg",
    type: "Date",
    API: "",
    fieldId: "",
    editDelete: "",
    checked: "",
  },
};

// Field with active status indicator (blue dot)
export const ActiveStatus: Story = {
  args: {
    label: "Priority Level",
    status: true,
    img_src: "/images/MessageInput/Aa.svg",
    type: "Select",
    API: "edit",
    fieldId: "",
    editDelete: "",
    checked: "true",
  },
};

// API field with custom Field ID
export const APIFieldWithLongId: Story = {
  args: {
    label: "User Metadata",
    status: false,
    img_src: "/images/MessageInput/Aa.svg",
    type: "JSON",
    API: "api",
    fieldId: "user_metadata_v2_schema_2024",
    editDelete: "",
    checked: "false",
  },
};