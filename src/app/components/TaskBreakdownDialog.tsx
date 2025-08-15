'use client';

import React, { useState, useTransition } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { breakDownTask } from '@/ai/flows/break-down-task';
import type { Task } from '@/types';
import { Loader2, Sparkles, CheckCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface TaskBreakdownDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  task: Task | null;
}

export function TaskBreakdownDialog({ isOpen, onOpenChange, task }: TaskBreakdownDialogProps) {
  const [isPending, startTransition] = useTransition();
  const [subTasks, setSubTasks] = useState<string[]>([]);
  const { toast } = useToast();

  React.useEffect(() => {
    if (task && isOpen) {
      setSubTasks([]);
      startTransition(async () => {
        try {
          const result = await breakDownTask({ taskTitle: task.title });
          setSubTasks(result.subTasks);
        } catch (error) {
          console.error('Error breaking down task:', error);
          toast({
            title: 'Breakdown Failed',
            description: 'Could not generate sub-tasks. Please try again.',
            variant: 'destructive',
          });
          onOpenChange(false);
        }
      });
    }
  }, [task, isOpen, onOpenChange, toast]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-headline flex items-center gap-2">
            <Sparkles className="text-primary" />
            AI Task Breakdown
          </DialogTitle>
          <DialogDescription>
            Here are some suggested sub-tasks for &quot;{task?.title}&quot;.
          </DialogDescription>
        </DialogHeader>

        {isPending && (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-4 text-muted-foreground">Generating sub-tasks...</p>
          </div>
        )}

        {!isPending && subTasks.length > 0 && (
           <Alert>
              <AlertTitle className="font-headline flex items-center gap-2">
                Suggested Sub-tasks
              </AlertTitle>
              <AlertDescription>
                <ul className="mt-4 space-y-3">
                  {subTasks.map((sub, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 mt-0.5 text-green-500" />
                      <span>{sub}</span>
                    </li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
        )}

        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
