'use server';

/**
 * @fileOverview A flow to suggest optimal task times based on past task completion data.
 *
 * - suggestTaskTimes - A function that suggests optimal task times.
 * - SuggestTaskTimesInput - The input type for the suggestTaskTimes function.
 * - SuggestTaskTimesOutput - The return type for the suggestTaskTimes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTaskTimesInputSchema = z.object({
  taskCompletionData: z
    .string()
    .describe(
      'Historical data of task completion times and durations, as a JSON string.'
    ),
  newTaskDuration: z
    .number()
    .describe('The estimated duration of the new task in minutes.'),
});

export type SuggestTaskTimesInput = z.infer<typeof SuggestTaskTimesInputSchema>;

const SuggestTaskTimesOutputSchema = z.object({
  suggestedTimes: z
    .string()
    .describe(
      'A JSON string containing an array of suggested start times for the new task, based on the provided task completion data.'
    ),
});

export type SuggestTaskTimesOutput = z.infer<typeof SuggestTaskTimesOutputSchema>;

export async function suggestTaskTimes(input: SuggestTaskTimesInput): Promise<SuggestTaskTimesOutput> {
  return suggestTaskTimesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTaskTimesPrompt',
  input: {schema: SuggestTaskTimesInputSchema},
  output: {schema: SuggestTaskTimesOutputSchema},
  prompt: `You are an AI assistant that suggests optimal task times based on past completion data.

  Analyze the provided task completion data and suggest three optimal start times for the new task.
  Consider the duration of the new task when suggesting start times.  The suggested times should avoid times when past tasks often went over schedule.

  Return the suggested start times as a JSON string array. The elements of this array must conform to Javascript date-time format.

  Task Completion Data: {{{taskCompletionData}}}
  New Task Duration: {{{newTaskDuration}}} minutes`,
});

const suggestTaskTimesFlow = ai.defineFlow(
  {
    name: 'suggestTaskTimesFlow',
    inputSchema: SuggestTaskTimesInputSchema,
    outputSchema: SuggestTaskTimesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
