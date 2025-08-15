export type Task = {
  id: string;
  title: string;
  description?: string;
  startTime: string; // ISO string
  endTime: string; // ISO string
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
};
