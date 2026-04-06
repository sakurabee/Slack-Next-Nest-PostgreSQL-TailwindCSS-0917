// components/templates/ProjectStarterKit/WorkflowsList.tsx
'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';
import WorkflowCard from '@/components/ui/WorkflowCard';

interface Workflow {
  id: string;
  title: string;
  desc: string;
  icon: string;
  isActive?: boolean;
}

interface WorkflowsListProps {
  workflows: Workflow[];
}

export default function WorkflowsList({ workflows: initialWorkflows }: WorkflowsListProps) {
  const [workflows, setWorkflows] = useState(initialWorkflows);

  const handleToggleWorkflow = (id: string) => {
    setWorkflows(prev => prev.map(w => 
      w.id === id ? { ...w, isActive: !w.isActive } : w
    ));
  };

  const handleCreateWorkflow = () => {
    console.log('Create new workflow');
  };

  const handleWorkflowClick = (workflow: Workflow) => {
    console.log('Workflow clicked:', workflow);
  };

  return (
    <motion.div key="workflows" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-[#1d1c1d]">Workflows</h2>
        <button 
          onClick={handleCreateWorkflow}
          className="text-sm border border-gray-300 px-3 py-1.5 rounded-md hover:bg-gray-50 flex items-center gap-1 transition"
        >
          <FiPlus className="w-3 h-3" /> Create workflow
        </button>
      </div>
      <div className="space-y-2">
        {workflows.map((workflow) => (
          <WorkflowCard
            key={workflow.id}
            title={workflow.title}
            desc={workflow.desc}
            icon={workflow.icon}
            isActive={workflow.isActive}
            onToggle={() => handleToggleWorkflow(workflow.id)}
            onClick={() => handleWorkflowClick(workflow)}
          />
        ))}
      </div>
    </motion.div>
  );
}