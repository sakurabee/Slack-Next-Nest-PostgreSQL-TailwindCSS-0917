// components/Layout/templates/ProjectStarterKit/index.tsx
'use client';

import React, { useState } from 'react';
import { Taps } from '@/components/ui/Taps';
import { TapsContent } from '@/components/ui/TapsContents';
import { TapsTrigger } from '@/components/ui/TapsTrigger';
import { TabProps } from '../TemplateModal/types';
import ProjectOverview from './ProjectOverview';
import ProjectTracker from './ProjectTracker';
import WorkflowsList from './WorkflowsList';

const DEFAULT_WORKFLOWS = [
  { id: '1', title: "Item status notification", desc: "Automatically send a message when a status changes.", icon: "/Speaker.png", isActive: true },
  { id: '2', title: "Welcome message", desc: "Send a message when someone joins the channel.", icon: "/Present.png", isActive: false },
  { id: '3', title: "Daily standup reminder", desc: "Post a reminder in the channel every morning.", icon: "⏰", isActive: true },
];

const TABS = [
  { id: 'overview', label: 'Project overview' },
  { id: 'tracker', label: 'Project tracker' },
  { id: 'workflows', label: 'Workflows' },
];

export default function ProjectStarterKit({ activeTab, setActiveTab, onDescriptionChange, channelId }: TabProps) {
  const [currentTab, setCurrentTab] = useState(activeTab || 'overview');

  const handleTabChange = (value: string) => {
    setCurrentTab(value);
    setActiveTab?.(value);
  };

  return (
    <div className="flex flex-col h-full">
      <Taps value={currentTab} onValueChange={handleTabChange}>
        {TABS.map(tab => (
          <TapsTrigger key={tab.id} value={tab.id}>
            {tab.label}
          </TapsTrigger>
        ))}
      </Taps>

      <TapsContent value="overview" activeValue={currentTab}>
        <ProjectOverview onDescriptionChange={onDescriptionChange} />
      </TapsContent>

      <TapsContent value="tracker" activeValue={currentTab}>
        <ProjectTracker channelId={channelId} />
      </TapsContent>

      <TapsContent value="workflows" activeValue={currentTab}>
        <WorkflowsList workflows={DEFAULT_WORKFLOWS} />
      </TapsContent>
    </div>
  );
}