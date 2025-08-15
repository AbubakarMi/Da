'use client';

import React, { useMemo } from 'react';
import { TaskCard } from './TaskCard';
import type { Task } from '@/types';
import { isToday, isFuture } from 'date-fns';

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onToggleComplete: (taskId: string) => void;
  onBreakdown: (task: Task) => void;
}

export function TaskList({ tasks, onEdit, onDelete, onToggleComplete, onBreakdown }: TaskListProps) {
  const { todayTasks, upcomingTasks, pastTasks } = useMemo(() => {
    const today: Task[] = [];
    const upcoming: Task[] = [];
    const past: Task[] = [];

    tasks.forEach((task) => {
      const startTime = new Date(task.startTime);
      if (task.completed || startTime < new Date()) {
         if (isToday(startTime) && !task.completed) today.push(task);
         else past.push(task);
      } else if (isToday(startTime)) {
        today.push(task);
      } else if (isFuture(startTime)) {
        upcoming.push(task);
      }
    });

    return {
      todayTasks: today.sort((a,b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()),
      upcomingTasks: upcoming.sort((a,b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()),
      pastTasks: past.sort((a,b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime()),
    };
  }, [tasks]);

  const renderTaskSection = (title: string, tasklist: Task[]) => (
    tasklist.length > 0 && (
      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4">{title}</h2>
        <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {tasklist.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggleComplete={onToggleComplete}
              onBreakdown={onBreakdown}
            />
          ))}
        </div>
      </section>
    )
  );

  return (
    <div className="space-y-8">
      {renderTaskSection("Today's Focus", todayTasks)}
      {renderTaskSection('Upcoming', upcomingTasks)}
      {renderTaskSection('Completed & Past', pastTasks)}
    </div>
  );
}
