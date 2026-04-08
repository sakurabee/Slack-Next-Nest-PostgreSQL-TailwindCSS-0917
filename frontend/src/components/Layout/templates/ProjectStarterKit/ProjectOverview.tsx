// components/Layout/templates/ProjectStarterKit/ProjectOverview.tsx
'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import CollapsibleSection from '@/components/ui/CollapsibleSection';
import { FiPlus, FiEdit2 } from 'react-icons/fi';
import Image from 'next/image';

interface ProjectOverviewProps {
  onDescriptionChange?: (description: string) => void;
}

const DEFAULT_GOALS = [
  "Launch MVP by end of Q2",
  "Reduce response time by 40%",
  "Onboard 5 new team members",
];

const DEFAULT_TEAM_MEMBERS = [
  { id: '1', role: "Project manager", name: "@sarah" },
  { id: '2', role: "Design lead", name: "@mike" },
  { id: '3', role: "Engineering lead", name: "@alex" },
];

const DEFAULT_RESOURCES = [
  { id: '1', name: "Project brief (Google Doc)", url: "#" },
  { id: '2', name: "Design system (Figma)", url: "#" },
  { id: '3', name: "Engineering roadmap (Linear)", url: "#" },
];

export default function ProjectOverview({ onDescriptionChange }: ProjectOverviewProps) {
  const [projectDescription, setProjectDescription] = useState('');
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [tempDescription, setTempDescription] = useState('');

  const handleSaveDescription = () => {
    setProjectDescription(tempDescription);
    onDescriptionChange?.(tempDescription);
    setIsEditingDescription(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Image src="/Beach.jpg" alt='beach' width={800} height={600} />
      <div className=" px-7 pt-8 space-y-4">
        <div>
          <h2 className="text-2xl font-bold font-[Slack-Lato Slack-Fractions appleLogo sans-serif] text-[28px] text-[#1d1c1d] mb-1">Project overview</h2>
          <p className="text-gray-500 text-sm mb-6">This canvas includes everything you need to know about this project along with links to important resources and people.</p>
        </div>

        <div>
          <h2 className='list-decimal list-inside space-y-1 text-sm text-gray-700'>Project description</h2>
          <p>Add a brief summary of your project.</p>
        </div>

        <CollapsibleSection title="Goals" icon="🎯" defaultExpanded>
          <>
            <ul className="list-decimal list-inside space-y-1 text-sm text-gray-700">
              {DEFAULT_GOALS.map((goal, idx) => (
                <li key={idx}>{goal}</li>
              ))}
            </ul>
            <button className="mt-3 text-xs text-[#1264a3] flex items-center gap-1 hover:underline">
              <FiPlus className="w-3 h-3" /> Add goal
            </button>
          </>
        </CollapsibleSection>

        <CollapsibleSection title="Team" icon="👥" defaultExpanded>
          <>
            <div className="border rounded-md overflow-hidden">
              <div className="grid grid-cols-2 text-xs font-medium text-gray-500 bg-gray-50 p-2 border-b">
                <div>Role</div>
                <div>Name</div>
              </div>
              {DEFAULT_TEAM_MEMBERS.map((member) => (
                <div key={member.id} className="grid grid-cols-2 p-2 text-sm border-b last:border-0">
                  <div className="font-medium text-gray-700">{member.role}</div>
                  <div className="text-[#1264a3]">{member.name}</div>
                </div>
              ))}
            </div>
            <button className="mt-3 text-xs text-[#1264a3] flex items-center gap-1 hover:underline">
              <FiPlus className="w-3 h-3" /> Add team member
            </button>
          </>
        </CollapsibleSection>

        <CollapsibleSection title="Key resources" icon="🔑" defaultExpanded>
          <>
            <ul className="list-decimal list-inside space-y-1 text-sm text-[#1264a3]">
              {DEFAULT_RESOURCES.map((resource) => (
                <li key={resource.id}>
                  <a href={resource.url} className="hover:underline">{resource.name}</a>
                </li>
              ))}
            </ul>
            <button className="mt-3 text-xs text-[#1264a3] flex items-center gap-1 hover:underline">
              <FiPlus className="w-3 h-3" /> Add resource
            </button>
          </>
        </CollapsibleSection>
      </div>
    </motion.div>
  );
}