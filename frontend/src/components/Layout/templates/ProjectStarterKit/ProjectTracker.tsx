// components/Layout/templates/ProjectStarterKit/ProjectTracker.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';
import TaskTable from '@/components/ui/TaskTable';

const DEFAULT_TASKS = [
  { id: 1, name: "Double check office supplies", status: "Not started", priority: 4, desc: "Move remaining stock" },
  { id: 2, name: "Finalize seating chart", status: "In progress", priority: 3, desc: "Get approval" },
  { id: 3, name: "Print welcome banner", status: "Blocked", priority: 2, desc: "Design team issue"  },
  { id: 4, name: "Onboard new security staff", status: "In progress", priority: 4, desc: "Contract and issue"  },
];

interface ProjectTrackerProps {
  channelId?: string;
}

export default function ProjectTracker({ channelId }: ProjectTrackerProps) {
  const handleAddTask = () => {
    console.log('Add task for channel:', channelId);
  };

  const handleTaskClick = (task: any) => {
    console.log('Task clicked:', task);
  };

  return (
    <motion.div key="tracker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="flex justify-between items-center mb-4 px-9 pt-9 ">
        <h2 className="text-3xl font-[Slack-Lato Slack-Fractions appleLogo sans-serif] font-bold text-[#1d1c1d]">Project tracker</h2>
        
      </div>
      
      <div className='px-9 '>
        <TaskTable
          tasks={DEFAULT_TASKS}
          onTaskClick={handleTaskClick}
          showAssignee={true}
          showDueDate={true}
        />
      </div>
    </motion.div>
  );
}