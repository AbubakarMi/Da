'use client';

import React, { useState, useMemo } from 'react';
import { AppSidebar } from './components/AppSidebar';
import { Header } from './components/Header';
import { UpcomingTasks } from './components/UpcomingTasks';
import { TaskList } from './components/TaskList';
import { TaskForm } from './components/TaskForm';
import { SidebarInset } from '@/components/ui/sidebar';
import type { Task } from '@/types';
import { MOCK_TASKS } from '@/lib/mock-data';
import { TaskBreakdownDialog } from './components/TaskBreakdownDialog';

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false);
  const [breakdownTask, setBreakdownTask] = useState<Task | null>(null);

  const handleCreateTask = () => {
    setEditingTask(null);
    setIsTaskFormOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsTaskFormOpen(true);
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const handleToggleComplete = (taskId: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleSaveTask = (taskData: Omit<Task, 'id' | 'completed'>) => {
    if (editingTask) {
      setTasks(
        tasks.map((task) =>
          task.id === editingTask.id ? { ...editingTask, ...taskData } : task
        )
      );
    } else {
      setTasks([
        ...tasks,
        {
          ...taskData,
          id: crypto.randomUUID(),
          completed: false,
        },
      ]);
    }
    setIsTaskFormOpen(false);
    setEditingTask(null);
  };
  
  const handleBreakdownTask = (task: Task) => {
    setBreakdownTask(task);
    setIsBreakdownOpen(true);
  };

  const upcomingTasks = useMemo(() => {
    const now = new Date();
    return tasks
      .filter(
        (task) => !task.completed && new Date(task.startTime) > now
      )
      .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
  }, [tasks]);

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <SidebarInset className="flex-1 flex flex-col">
        <Header onNewTask={handleCreateTask} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 space-y-8">
          <UpcomingTasks tasks={upcomingTasks} onEdit={handleEditTask} />
          <TaskList
            tasks={tasks}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
            onToggleComplete={handleToggleComplete}
            onBreakdown={handleBreakdownTask}
          />
        </main>
      </SidebarInset>
      <TaskForm
        isOpen={isTaskFormOpen}
        onOpenChange={setIsTaskFormOpen}
        onSave={handleSaveTask}
        task={editingTask}
        allTasks={tasks}
      />
      <TaskBreakdownDialog
        isOpen={isBreakdownOpen}
        onOpenChange={setIsBreakdownOpen}
        task={breakdownTask}
      />
    </div>
  );
}
