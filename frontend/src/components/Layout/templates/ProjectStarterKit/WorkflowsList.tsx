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

  const handleCreateWorkflow = () => {
    console.log('Create new workflow');
  };

  const handleWorkflowClick = (workflow: Workflow) => {
    console.log('Workflow clicked:', workflow);
  };

  return (
    <motion.div
      key="workflows"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-xl  border-gray-200 p-4 shadow-sm"
    >
      

      {/* List */}
      <div className="divide-y divide-gray-100">
        {workflows.map((workflow) => (
          <motion.div
            key={workflow.id}
            whileHover={{ scale: 1.01 }}
            className="py-2"
          >
            <WorkflowCard
              title={workflow.title}
              desc={workflow.desc}
              icon={workflow.icon}
              isActive={workflow.isActive}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}