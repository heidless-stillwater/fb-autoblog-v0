'use server';

/**
 * @fileOverview A flow to generate blog topics related to steampunk using AI.
 *
 * - generateBlogTopics - A function that generates blog topics.
 * - GenerateBlogTopicsOutput - The output type for the generateBlogTopics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBlogTopicsOutputSchema = z.object({
  topics: z.array(
    z.string().describe('A blog topic idea related to steampunk.')
  ).describe('An array of blog topics.')
});

export type GenerateBlogTopicsOutput = z.infer<typeof GenerateBlogTopicsOutputSchema>;

export async function generateBlogTopics(): Promise<GenerateBlogTopicsOutput> {
  return generateBlogTopicsFlow();
}

const generateBlogTopicsPrompt = ai.definePrompt({
  name: 'generateBlogTopicsPrompt',
  output: {schema: GenerateBlogTopicsOutputSchema},
  prompt: `You are a blog topic generator. Generate a maximum of 5 blog topics related to steampunk. Return the topics in the requested JSON format.\n`,
});

const generateBlogTopicsFlow = ai.defineFlow(
  {
    name: 'generateBlogTopicsFlow',
    outputSchema: GenerateBlogTopicsOutputSchema,
  },
  async () => {
    const {output} = await generateBlogTopicsPrompt();
    return output!;
  }
);
