'use client';

import React from 'react';
import { AppSidebar } from '../components/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { Header } from '../components/Header';
import { TaskCompletionChart } from './TaskCompletionChart';
import { PriorityPieChart } from './PriorityPieChart';
import { MOCK_TASKS } from '@/lib/mock-data';

export default function StatsPage() {
  const tasks = MOCK_TASKS;

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <SidebarInset className="flex-1 flex flex-col">
        <Header onNewTask={() => {}} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-headline font-bold">Your Productivity Stats</h1>
            <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
                <TaskCompletionChart tasks={tasks} />
                <PriorityPieChart tasks={tasks} />
            </div>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}
