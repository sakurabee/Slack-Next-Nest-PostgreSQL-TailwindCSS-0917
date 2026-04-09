import type { Meta, StoryObj } from '@storybook/react';
import AttachmentsTab from './AttachmentsTab';
import { AttachmentType } from '@/types/settingsTypes';

const mockData: AttachmentType = {
  intro: 'Slack will automatically display previews for links when possible.',
  title: 'Blocked previews',
  description:
    'To block previews from a specific link or domain for your entire workspace, click the × to the left of the preview inside Slack. You’ll then have an option to block all previews from that domain.',
  overview:
    'Once a domain is blocked, you’ll see it listed here.',
};

const meta: Meta<typeof AttachmentsTab> = {
  title: 'Settings/AttachmentsTab',
  component: AttachmentsTab,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof AttachmentsTab>;

export const Default: Story = {
  args: {
    data: mockData,
  },
};

export const CustomContent: Story = {
  args: {
    data: {
      intro: 'Previews help users quickly understand shared links.',
      title: 'Preview Restrictions',
      description:
        'You can disable previews for certain domains to maintain privacy or reduce clutter.',
      overview:
        'Restricted domains will appear in a managed list here.',
    },
  },
};

export const EmptyState: Story = {
  args: {
    data: {
      intro: '',
      title: 'No Data',
      description: '',
      overview: '',
    },
  },
};