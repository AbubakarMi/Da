'use client';

import React, { useMemo } from 'react';
import { Bar, BarChart, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { Task } from '@/types';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

interface TaskCompletionChartProps {
  tasks: Task[];
}

export function TaskCompletionChart({ tasks }: TaskCompletionChartProps) {
  const data = useMemo(() => {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((task) => task.completed).length;
    const incompleteTasks = totalTasks - completedTasks;
    
    return [
      { name: 'Tasks', completed: completedTasks, incomplete: incompleteTasks, total: totalTasks },
    ];
  }, [tasks]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Task Completion</CardTitle>
        <CardDescription>A summary of your completed and incomplete tasks.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}} className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="vertical" stackOffset="expand" margin={{ top: 10, right: 10, left: 10, bottom: 10 }}>
                    <XAxis type="number" hide />
                    <YAxis type="category" dataKey="name" hide />
                    <Tooltip
                        cursor={{fill: 'hsl(var(--muted))'}}
                        content={<ChartTooltipContent 
                            formatter={(value, name, props) => (
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full" style={{backgroundColor: props.color}}/>
                                    <span>{`${name}: ${value} (${((value / (props.payload.total || 1)) * 100).toFixed(0)}%)`}</span>
                                </div>
                            )}
                        />}
                    />
                    <Legend />
                    <Bar dataKey="completed" stackId="a" fill="hsl(var(--chart-1))" name="Completed" radius={[5, 5, 5, 5]} />
                    <Bar dataKey="incomplete" stackId="a" fill="hsl(var(--muted))" name="Incomplete" radius={[5, 5, 5, 5]} />
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
