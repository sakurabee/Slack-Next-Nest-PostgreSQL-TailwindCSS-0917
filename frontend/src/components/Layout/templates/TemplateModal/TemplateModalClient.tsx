// components/Layout/templates/TemplateModal/TemplateModalClient.tsx
'use client';

import React from 'react';
import Modal from '@/components/ui/Modal';
import TemplateSidebar from './TemplateSidebar';
import TemplateContent from './TemplateContent';
import { useTemplateModal } from '@/hooks/useTemplateModal';
import { TemplateModalProps } from './types';

export default function TemplateModalClient({
  isOpen,
  onClose,
  onNext,
  channelName = "task-news",
  channelId
}: TemplateModalProps) {
  const {
    selectedTemplate,
    activeTab,
    setActiveTab,
    handleTemplateChange,
    handleNext,
    templates,
    isLoading,
    error,
    updateTemplateData,
  } = useTemplateModal({
    channelId,
    onTemplateApplied: onNext,
  });

  // Don't render if not open
  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="full">
      {error && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-50 bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded-md text-sm">
          {error}
        </div>
      )}
      {/* <div className="flex flex-1 w-270 h-143.5 bg-black overflow-hidden">
        <div className="w-62.5 h-full`"> */}
          <TemplateSidebar
            templates={templates}
            selectedTemplate={selectedTemplate}
            onSelectTemplate={handleTemplateChange}
            onNext={() => {
              handleNext();
              onNext?.();
            }}
            channelName={channelName}
            isLoading={isLoading}
          />
        {/* </div> */}

        {/* <div className="w-207.5 px-5 h-117.5 py-10 "> */}
          <TemplateContent
            selectedTemplate={selectedTemplate}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            channelName={channelName}
            channelId={channelId}
            onClose={onClose}
            onDescriptionChange={(desc) => updateTemplateData('projectDescription', desc)}
          />
        {/* </div> */}

      {/* </div> */}
    </Modal>
  );
}