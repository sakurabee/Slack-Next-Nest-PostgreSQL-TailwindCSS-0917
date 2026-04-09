import type { Meta, StoryObj } from "@storybook/react";
import SectionCard from "./SectionCard";
import FieldRow from "./FieldRow";

const meta: Meta<typeof SectionCard> = {
  title: "Components/ui/admin/Element/SectionCard",
  component: SectionCard,
  parameters: {
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof SectionCard>;

export const HeaderSection: Story = {
  render: () => (
    <div className="w-200">
      <SectionCard title="Header">
        <FieldRow
          label="Profile Picture"
          status={false}
          img_src="/images/MessageInput/image.png"
          type="Image"
          API="edit"
          fieldId=""
          editDelete="edit"
          checked="true"
        />

        <FieldRow
          label="Name"
          status={true}
          img_src="/images/MessageInput/Aa.svg"
          type="Short Text"
          API="edit"
          fieldId=""
          editDelete="edit"
          checked="true"
        />

        <FieldRow
          label="Title"
          status={false}
          img_src="/images/MessageInput/Aa.svg"
          type="Short Text"
          API="edit"
          fieldId=""
          editDelete="edit"
          checked="false"
        />
      </SectionCard>
    </div>
  ),
};

export const ContactSection: Story = {
  render: () => (
    <div className="w-200">
      <SectionCard title="Contact information">
        <FieldRow
          label="Email Address"
          status={false}
          img_src="/images/MessageInput/LuMic.svg"
          type="Short Text"
          API="edit"
          fieldId=""
          editDelete="edit"
          checked="true"
        />

        <FieldRow
          label="Phone"
          status={false}
          img_src="/images/MessageInput/Aa.svg"
          type="Short Text"
          API="edit"
          fieldId=""
          editDelete="delete"
          checked="true"
        />
      </SectionCard>
    </div>
  ),
};

export const ApiSection: Story = {
  render: () => (
    <div className="w-200">
      <SectionCard title="Affiliations">
        <FieldRow
          label="Organization"
          status={false}
          img_src="/images/MessageInput/Aa.svg"
          type="Short Text"
          API="api"
          fieldId="XF0AREC2PQFM"
          editDelete="edit"
          checked="false"
        />

        <FieldRow
          label="Division"
          status={false}
          img_src="/images/MessageInput/Aa.svg"
          type="Short Text"
          API="api"
          fieldId="XF0ARHBB3SFP"
          editDelete="edit"
          checked=""
        />
      </SectionCard>
    </div>
  ),
};