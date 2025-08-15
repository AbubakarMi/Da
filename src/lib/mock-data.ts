import type { Task } from '@/types';

const now = new Date();

const getTodayAt = (hours: number, minutes: number = 0) => {
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
};

export const MOCK_TASKS: Task[] = [
  {
    id: '1',
    title: 'Finalize Q3 report presentation',
    description: 'Gather final data points and create slides for the meeting on Friday.',
    startTime: getTodayAt(9, 0).toISOString(),
    endTime: getTodayAt(11, 0).toISOString(),
    priority: 'high',
    completed: false,
  },
  {
    id: '2',
    title: 'Design new landing page mockups',
    description: 'Create 3-4 variations of the new landing page for A/B testing.',
    startTime: new Date(now.getTime() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now
    endTime: new Date(now.getTime() + 5 * 60 * 60 * 1000).toISOString(), // 5 hours from now
    priority: 'medium',
    completed: false,
  },
  {
    id: '3',
    title: 'Client check-in call with Acme Corp',
    description: 'Discuss project progress and next steps.',
    startTime: new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString(), // Tomorrow
    endTime: new Date(now.getTime() + 24.5 * 60 * 60 * 1000).toISOString(),
    priority: 'high',
    completed: false,
  },
  {
    id: '4',
    title: 'Review team pull requests',
    description: 'Go through open PRs on GitHub and provide feedback.',
    startTime: getTodayAt(14, 0).toISOString(),
    endTime: getTodayAt(15, 30).toISOString(),
    priority: 'low',
    completed: false,
  },
  {
    id: '5',
    title: 'Weekly sync with marketing team',
    description: 'Align on upcoming campaigns and content schedule.',
    startTime: getTodayAt(11, 30).toISOString(),
    endTime: getTodayAt(12, 0).toISOString(),
    priority: 'medium',
    completed: true,
  },
  {
    id: '6',
    title: 'Plan personal weekend trip',
    description: 'Research destinations and book accommodation.',
    startTime: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
    endTime: new Date(now.getTime() + 2.1 * 24 * 60 * 60 * 1000).toISOString(),
    priority: 'low',
    completed: false,
  },
];
