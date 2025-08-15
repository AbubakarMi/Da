'use client';

import React from 'react';
import type { Task } from '@/types';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreVertical, Edit, Trash2, Flame, Zap, Snowflake, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onToggleComplete: (taskId: string) => void;
  onBreakdown: (task: Task) => void;
}

const priorityConfig = {
  high: { icon: Flame, color: 'text-red-500', bg: 'bg-red-500/10', ring: 'ring-red-500/30' },
  medium: { icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-500/10', ring: 'ring-yellow-500/30' },
  low: { icon: Snowflake, color: 'text-blue-500', bg: 'bg-blue-500/10', ring: 'ring-blue-500/30' },
};

export function TaskCard({ task, onEdit, onDelete, onToggleComplete, onBreakdown }: TaskCardProps) {
  const { icon: Icon, color, bg, ring } = priorityConfig[task.priority];
  const isPast = new Date(task.endTime) < new Date() && !task.completed;

  return (
    <Card className={cn(
      'flex flex-col h-full transition-all duration-300',
      task.completed ? 'bg-muted/50 text-muted-foreground' : 'bg-card',
      isPast && 'border-destructive/50',
    )}>
      <CardHeader className="flex-row items-start gap-4 space-y-0 pb-4">
        <div className="flex items-center space-x-2 flex-1">
          <Checkbox
            id={`task-${task.id}`}
            checked={task.completed}
            onCheckedChange={() => onToggleComplete(task.id)}
            aria-label={`Mark task ${task.title} as ${task.completed ? 'incomplete' : 'complete'}`}
          />
          <div className='flex-1'>
            <CardTitle className={cn('font-headline text-lg', task.completed && 'line-through')}>
              {task.title}
            </CardTitle>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(task)}>
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onBreakdown(task)}>
              <Bot className="mr-2 h-4 w-4" />
              Breakdown
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onDelete(task.id)} className="text-destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="flex-1 text-sm">
        {task.description}
      </CardContent>
      <CardFooter className="flex justify-between items-center text-xs text-muted-foreground pt-4">
        <div className={cn('flex items-center gap-2 rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset', bg, color, ring)}>
          <Icon className="h-3 w-3" />
          <span>{task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}</span>
        </div>
        <div>
          <span>{format(new Date(task.startTime), 'p')} - {format(new Date(task.endTime), 'p')}</span>
        </div>
      </CardFooter>
    </Card>
  );
}
