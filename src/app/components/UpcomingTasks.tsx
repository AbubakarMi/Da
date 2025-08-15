'use client';

import React, from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import type { Task } from '@/types';
import { Button } from '@/components/ui/button';
import { Edit, Clock } from 'lucide-react';
import { formatDistanceToNowStrict } from 'date-fns';

interface UpcomingTasksProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
}

const Countdown = ({ to }: { to: string }) => {
  const [timeLeft, setTimeLeft] = React.useState(formatDistanceToNowStrict(new Date(to), { addSuffix: true }));

  React.useEffect(() => {
    const targetDate = new Date(to);
    if (targetDate <= new Date()) {
      setTimeLeft("soon");
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft(formatDistanceToNowStrict(targetDate, { addSuffix: true }));
    }, 1000);

    return () => clearInterval(interval);
  }, [to]);

  return <span className="font-mono text-sm font-medium text-primary">{timeLeft}</span>;
};


export function UpcomingTasks({ tasks, onEdit }: UpcomingTasksProps) {
  if (tasks.length === 0) {
    return null;
  }

  return (
    <section>
      <h2 className="text-2xl font-headline font-semibold mb-4">Upcoming Tasks</h2>
      <Carousel
        opts={{
          align: 'start',
        }}
        className="w-full"
      >
        <CarouselContent>
          {tasks.map((task) => (
            <CarouselItem key={task.id} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <Card className="h-full flex flex-col transition-all hover:shadow-lg hover:-translate-y-1">
                  <CardHeader className='pb-2'>
                    <div className="flex justify-between items-start">
                      <CardTitle className="font-headline text-lg mb-1">{task.title}</CardTitle>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onEdit(task)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center text-muted-foreground gap-2">
                       <Clock className="h-4 w-4" />
                       <Countdown to={task.startTime} />
                    </div>
                  </CardHeader>
                  <CardContent className='flex-1'>
                    <p className="text-sm text-muted-foreground line-clamp-2">{task.description}</p>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="ml-12" />
        <CarouselNext className="mr-12" />
      </Carousel>
    </section>
  );
}
