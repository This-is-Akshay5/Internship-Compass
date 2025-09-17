'use server';

/**
 * @fileOverview Generates internship recommendations based on candidate profile.
 *
 * - generateInternshipRecommendations - A function that generates internship recommendations.
 * - InternshipRecommendationInput - The input type for the generateInternshipRecommendations function.
 * - InternshipRecommendationOutput - The return type for the generateInternshipRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InternshipRecommendationInputSchema = z.object({
  education: z.string().describe("The candidate's education level."),
  skills: z.array(z.string()).describe("The candidate's skills."),
  sectorInterests: z.array(z.string()).describe("The candidate's areas of interest for internships."),
  locationPreferences: z.string().describe("The candidate's preferred locations for internships."),
});

export type InternshipRecommendationInput = z.infer<
  typeof InternshipRecommendationInputSchema
>;

const InternshipRecommendationOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      title: z.string().describe('The title of the internship.'),
      company: z.string().describe('The company offering the internship.'),
      description: z.string().describe('A brief description of the internship.'),
      relevanceScore: z.number().describe('A score indicating how relevant the internship is to the candidate.'),
      websiteUrl: z.string().url().describe("A plausible URL for the internship, which could be the company's career page or a job posting. This should be a clickable URL.")
    })
  ).describe('A list of recommended internships.'),
});

export type InternshipRecommendationOutput = z.infer<
  typeof InternshipRecommendationOutputSchema
>;

export async function generateInternshipRecommendations(
  input: InternshipRecommendationInput
): Promise<InternshipRecommendationOutput> {
  return generateInternshipRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'internshipRecommendationPrompt',
  input: {
    schema: InternshipRecommendationInputSchema,
  },
  output: {
    schema: InternshipRecommendationOutputSchema,
  },
  prompt: `You are an AI assistant that recommends internships to candidates.

  Based on the candidate's profile, academic background, interests, and location preferences, suggest 3-5 most relevant internships.

  Candidate Profile:
  Education: {{{education}}}
  Skills: {{#each skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Sector Interests: {{#each sectorInterests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Location Preferences: {{{locationPreferences}}}

  Respond with a JSON object that contains an array of internship recommendations. Each recommendation should include the title, company, description, relevanceScore, and websiteUrl of the internship.
  The relevanceScore is a number between 0 and 1, indicating how relevant the internship is to the candidate, the higher the better.
  The websiteUrl should be a plausible URL for the internship, which could be the company's career page or a job posting. This should be a clickable URL.
  `,
});

const generateInternshipRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateInternshipRecommendationsFlow',
    inputSchema: InternshipRecommendationInputSchema,
    outputSchema: InternshipRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
