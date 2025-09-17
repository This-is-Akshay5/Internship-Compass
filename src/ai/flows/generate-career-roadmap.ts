'use server';

/**
 * @fileOverview Generates a career roadmap based on user interests.
 *
 * - generateCareerRoadmap - A function that generates a career roadmap.
 * - CareerRoadmapInput - The input type for the generateCareerRoadmap function.
 * - CareerRoadmapOutput - The return type for the generateCareerRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerRoadmapInputSchema = z.object({
  interests: z.array(z.string()).describe("The user's career interests."),
});
export type CareerRoadmapInput = z.infer<typeof CareerRoadmapInputSchema>;

const CareerRoadmapOutputSchema = z.object({
  roadmap: z.array(
    z.object({
      step: z.number().describe('The step number in the roadmap.'),
      title: z.string().describe('The title of the roadmap step.'),
      description: z.string().describe('A detailed description of the roadmap step.'),
      skillsToLearn: z.array(z.string()).describe('A list of skills to learn in this step.'),
      projectIdeas: z.array(z.string()).describe('A list of project ideas to build a portfolio.'),
    })
  ).describe('A list of steps forming the career roadmap.'),
});
export type CareerRoadmapOutput = z.infer<typeof CareerRoadmapOutputSchema>;

export async function generateCareerRoadmap(
  input: CareerRoadmapInput
): Promise<CareerRoadmapOutput> {
  return generateCareerRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'careerRoadmapPrompt',
  input: {
    schema: CareerRoadmapInputSchema,
  },
  output: {
    schema: CareerRoadmapOutputSchema,
  },
  prompt: `You are an expert career advisor. Based on the user's interests, generate a 5-step career roadmap.
  For each step, provide a title, a detailed description, a list of key skills to learn, and some project ideas to help build a portfolio.

  User Interests: {{#each interests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Respond with a JSON object containing the roadmap.
  `,
});


const generateCareerRoadmapFlow = ai.defineFlow(
  {
    name: 'generateCareerRoadmapFlow',
    inputSchema: CareerRoadmapInputSchema,
    outputSchema: CareerRoadmapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      return {roadmap: []};
    }
    return output;
  }
);
