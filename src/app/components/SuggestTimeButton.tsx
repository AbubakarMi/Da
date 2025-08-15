'use client';

import React, { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sparkles, Loader2 } from 'lucide-react';
import { suggestTaskTimes } from '@/ai/flows/suggest-task-times';
import type { Task } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

interface SuggestTimeButtonProps {
  allTasks: Task[];
  setStartTime: (date: Date) => void;
  setEndTime: (date: Date) => void;
}

export function SuggestTimeButton({ allTasks, setStartTime, setEndTime }: SuggestTimeButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [duration, setDuration] = useState(60);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const { toast } = useToast();

  const handleSuggestTimes = () => {
    if (duration <= 0) {
      toast({
        title: 'Invalid Duration',
        description: 'Please enter a task duration greater than 0 minutes.',
        variant: 'destructive',
      });
      return;
    }
    
    startTransition(async () => {
      try {
        const taskCompletionData = JSON.stringify(allTasks);
        const result = await suggestTaskTimes({
          taskCompletionData,
          newTaskDuration: duration,
        });
        const suggestedTimes = JSON.parse(result.suggestedTimes);
        setSuggestions(suggestedTimes);
         toast({
          title: 'Suggestions Ready!',
          description: 'Pick one of the suggested start times.',
        });
      } catch (error) {
        console.error('Error suggesting task times:', error);
        toast({
          title: 'Suggestion Failed',
          description: 'Could not generate time suggestions. Please try again.',
          variant: 'destructive',
        });
      }
    });
  };

  const handleSelectSuggestion = (time: string) => {
    const startTime = new Date(time);
    const endTime = new Date(startTime.getTime() + duration * 60 * 1000);
    setStartTime(startTime);
    setEndTime(endTime);
    setSuggestions([]);
  };

  return (
    <div className="space-y-2 rounded-lg border p-4 bg-muted/30">
        <div className="flex items-end gap-4">
            <div className="flex-1 space-y-1">
                <Label htmlFor="duration">Task Duration (minutes)</Label>
                <Input
                    id="duration"
                    type="number"
                    value={duration}
                    onChange={(e) => setDuration(parseInt(e.target.value, 10) || 0)}
                    placeholder="e.g., 60"
                />
            </div>
            <Button type="button" onClick={handleSuggestTimes} disabled={isPending || duration <= 0}>
                {isPending ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <Sparkles className="mr-2 h-4 w-4" />
                )}
                Suggest Times
            </Button>
        </div>

        {suggestions.length > 0 && (
            <div className="pt-2">
                <p className="text-sm font-medium mb-2">Suggestions:</p>
                <div className="flex flex-wrap gap-2">
                    {suggestions.map((time, index) => (
                        <Button
                            key={index}
                            type="button"
                            variant="outline"
                            onClick={() => handleSelectSuggestion(time)}
                        >
                            {format(new Date(time), 'MMM d, p')}
                        </Button>
                    ))}
                </div>
            </div>
        )}
    </div>
  );
}
