// components/Layout/templates/TemplateModal/TemplateSidebar.tsx
'use client';

import React from 'react';
import { FiChevronRight, FiGrid } from 'react-icons/fi';
import { Template } from './types';

interface TemplateSidebarProps {
  templates: Template[];
  selectedTemplate: Template;
  onSelectTemplate: (templateId: string) => void;
  onNext?: () => void;
  channelName: string;
  isLoading?: boolean;
}

export default function TemplateSidebar({ 
  templates, 
  selectedTemplate, 
  onSelectTemplate, 
  onNext,
  channelName,
  isLoading = false
}: TemplateSidebarProps) {
  return (
    <div className="w-62.5 pt-6 pl-5 bg-[#f8f8f8] border-r  border-gray-200 flex flex-col">
      <div className="h-28.5 w-51.5 flex flex-col">
        <h2 className=" pl-3 text-[18px] text-base/6 tracking-tight font-bold ">
          Add template to <span className="font-bold">#{channelName}</span>
        </h2>
        <p className="text-[15px] pb-1 text-base/5.75 pl-3 font-medium  text-gray-700 mt-1 tracking-tight">
          Templates are pre-configured bundles to kickstart channel setup.{" "}
          <a href="#" className="text-[#1264a3] hover:underline">Learn more</a>
        </p>
      </div>

      <div className="flex-1 w-full h-89 overflow-y-auto py-2">
        {/* <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-4 py-1 flex items-center gap-2">
          <FiGrid className="w-3 h-3" />
          Templates
        </div> */}
        {templates.map((template) => (
          <TemplateListItem
            key={template.id}
            template={template}
            isSelected={selectedTemplate.id === template.id}
            onSelect={() => onSelectTemplate(template.id)}
          />
        ))}
        <button className="text-[#1264a3] pl-3 text-sm font-medium hover:underline w-full text-left">
          Show all templates
        </button>
      </div>

      <div className="p-4 border-t border-gray-200 space-y-3">
        <button 
          onClick={onNext}
          disabled={isLoading}
          className="w-full bg-[#007a5a] hover:bg-[#006645] disabled:bg-gray-400 text-white font-medium py-2 rounded-md transition flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Applying...
            </>
          ) : (
            'Next'
          )}
        </button>
      </div>
    </div>
  );
}

function TemplateListItem({ template, isSelected, onSelect }: { 
  template: Template; 
  isSelected: boolean; 
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={`w-49.5 h-7.5 text-left pl-2 mr-2 py-1 flex items-center justify-between transition group ${
        isSelected
          ? "bg-[#1264a3]  mr-1.5 rounded-lg text-white"
          : "hover:bg-gray-200 text-gray-700"
      }`}
    >
      <div className={`flex ${template.tracking}  font-[ Slack-Fractions appleLogo  sans-serif]  items-center gap-2`}>
        {/* {template.icon && <span className="text-base">{template.icon}</span>} */}
        <span className={isSelected ? "font-normal  " : ""}>{template.name}</span>
      </div>
      {/* {isSelected && <FiChevronRight className="w-3 h-3" />} */}
    </button>
  );
}