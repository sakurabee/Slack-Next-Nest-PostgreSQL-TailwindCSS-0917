import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import ChannelInfo from './ChannelInfo';

export default {
  title: 'Components/ChannelInfo',
  component: ChannelInfo,
} as ComponentMeta<typeof ChannelInfo>;

const Template: ComponentStory<typeof ChannelInfo> = (args) => <ChannelInfo {...args} />;

export const Default = Template.bind({});
Default.args = {
  channelName: '#general',
  managedBy: 'Midas',
  createdBy: 'Midas',
  createdDate: 'March 18, 2026',
  membersCount: 12,
  channelId: 'C0ALXM15XL7',
};