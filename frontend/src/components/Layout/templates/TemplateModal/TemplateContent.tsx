// components/Layout/templates/TemplateModal/TemplateContent.tsx
'use client';

import React from 'react';
import { FiX } from 'react-icons/fi';
import { Template, TabProps } from './types';
import Image from 'next/image';

interface TemplateContentProps {
  selectedTemplate: Template;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  channelName: string;
  channelId?: string;
  onClose?: () => void;
  onDescriptionChange?: (description: string) => void;
}

export default function TemplateContent({
  selectedTemplate,
  activeTab,
  setActiveTab,
  channelName,
  channelId,
  onClose,
  onDescriptionChange
}: TemplateContentProps) {
  const TemplateComponent = selectedTemplate.component;

  return (
    <div className="flex-1 flex-col px-19 pt-16 w-full h-full pb-10 bg-[#e8e8e8] overflow-hidden">
      {onClose && (
            <button
              onClick={onClose}
              className="right-7 absolute top-23.5 text-gray-600 hover:text-gray-600 transition hover:bg-gray-100"
            >
              <FiX className="w-5.75 h-5.75" />
            </button>
          )}
      <div className='w-full h-full bg-white rounded-xl scroll-auto'>
        <div className="flex items-center pl-5.5 pt-5 pb-3 border-b  text-gray-500 border-gray-200">
          <Image src="/lock.svg" alt='lock' width={18} height={18} />
          <span className="font-[Slack-Lato Slack-Fractions appleLogo sans-serif] font-bold text-[18px]">{channelName}</span>
          
        </div>
        <div className='w-full h-94.25 scroll-my-5'>
          <TemplateComponent
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onDescriptionChange={onDescriptionChange}
            channelId={channelId}
          />
        </div>
      </div>
    </div>
  );
}