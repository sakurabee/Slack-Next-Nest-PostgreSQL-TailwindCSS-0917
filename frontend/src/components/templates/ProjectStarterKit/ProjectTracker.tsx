// components/templates/ProjectStarterKit/ProjectTracker.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';
import TaskTable from '@/components/ui/TaskTable';

const DEFAULT_TASKS = [
  { id: 1, name: "Double check office supplies", status: "Not started", priority: 4, desc: "Move remaining stock", assignee: "@john", dueDate: "2024-01-15" },
  { id: 2, name: "Finalize seating chart", status: "In progress", priority: 3, desc: "Get approval", assignee: "@jane", dueDate: "2024-01-20" },
  { id: 3, name: "Print welcome banner", status: "Blocked", priority: 2, desc: "Design team issue", assignee: "@bob", dueDate: "2024-01-25" },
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
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-[#1d1c1d]">Project tracker</h2>
        <button 
          onClick={handleAddTask}
          className="text-sm bg-[#007a5a] text-white px-3 py-1.5 rounded-md hover:bg-[#006645] flex items-center gap-1 transition"
        >
          <FiPlus className="w-3 h-3" /> Add task
        </button>
      </div>
      <TaskTable 
        tasks={DEFAULT_TASKS} 
        onTaskClick={handleTaskClick}
        showAssignee={true}
        showDueDate={true}
      />
    </motion.div>
  );
}