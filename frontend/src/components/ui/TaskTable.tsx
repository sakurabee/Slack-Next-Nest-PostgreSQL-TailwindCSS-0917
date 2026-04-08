// components/ui/TaskTable.tsx
'use client';

import React from 'react';
import StatusBadge from './StatusBadge';

interface Task {
  id: number;
  name: string;
  status: string;
  priority: number;
  desc: string;
}

interface TaskTableProps {
  tasks: Task[];
  onTaskClick?: (task: Task) => void;
  showAssignee?: boolean;
  showDueDate?: boolean;
}

export default function TaskTable({ tasks, onTaskClick, showAssignee = false, showDueDate = false }: TaskTableProps) {
  const getPriorityStars = (priority: number) => {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4].map((s) => (
          <span key={s} className={s <= priority ? "text-yellow-400" : "text-gray-300"}>★</span>
        ))}
      </div>
    );
  };

  const columnCount = 4 + (showAssignee ? 1 : 0) + (showDueDate ? 1 : 0);
  const gridCols = `grid-cols-${columnCount}`;

  return (
    <div className="border-[#F8F8F8] rounded-md overflow-hidden">
      <div className="grid grid-cols-12  bg-gray-50 text-xs font-medium text-gray-500 p-3 ">
        <div className="col-span-4">Task</div>
        <div className="col-span-3">Status</div>
        <div className="col-span-2">Priority</div>
        <div className='col-span-2'>Description</div>
      </div>
      <div className='border rounded-xl'>
        {tasks.map((task) => (
          <div
            key={task.id}
            className="grid grid-cols-12  p-5 text-sm last:border-b-0 border-b cursor-pointer"
            onClick={() => onTaskClick?.(task)}

          >
            <div className="col-span-4 font-medium">{task.name}</div>
            <div className="col-span-3">
              <StatusBadge status={task.status} />
            </div>
            <div className="col-span-2">{getPriorityStars(task.priority)}</div>

            <div className="col-span-3 text-gray-500 truncate">{task.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}