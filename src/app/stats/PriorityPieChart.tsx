'use client';

import React, { useMemo } from 'react';
import { Pie, PieChart, ResponsiveContainer, Tooltip, Legend, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { Task } from '@/types';

interface PriorityPieChartProps {
  tasks: Task[];
}

const COLORS = {
  high: 'hsl(var(--chart-1))',
  medium: 'hsl(var(--chart-2))',
  low: 'hsl(var(--chart-3))',
};

export function PriorityPieChart({ tasks }: PriorityPieChartProps) {
  const data = useMemo(() => {
    const priorityCounts = tasks.reduce(
      (acc, task) => {
        acc[task.priority]++;
        return acc;
      },
      { high: 0, medium: 0, low: 0 }
    );

    return Object.entries(priorityCounts).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value,
    })).filter(item => item.value > 0);
  }, [tasks]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Priority Breakdown</CardTitle>
        <CardDescription>How your tasks are distributed by priority.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                borderColor: 'hsl(var(--border))',
              }}
            />
            <Legend />
            <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[entry.name.toLowerCase() as keyof typeof COLORS]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
