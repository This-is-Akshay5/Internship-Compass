'use server';
/**
 * @fileOverview Provides an explanation of why an internship was recommended.
 *
 * - explainRecommendationRationale - A function that provides the rationale for an internship recommendation.
 * - ExplainRecommendationRationaleInput - The input type for the explainRecommendationRationale function.
 * - ExplainRecommendationRationaleOutput - The return type for the explainRecommendationRationale function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainRecommendationRationaleInputSchema = z.object({
  candidateProfile: z
    .string()
    .describe('The profile of the candidate, including education, skills, interests, and location preferences.'),
  internshipDetails: z.string().describe('The details of the internship listing.'),
});
export type ExplainRecommendationRationaleInput = z.infer<
  typeof ExplainRecommendationRationaleInputSchema
>;

const ExplainRecommendationRationaleOutputSchema = z.object({
  rationale: z
    .string()
    .describe(
      'A brief explanation of why the internship was recommended to the candidate.'
    ),
});
export type ExplainRecommendationRationaleOutput = z.infer<
  typeof ExplainRecommendationRationaleOutputSchema
>;

export async function explainRecommendationRationale(
  input: ExplainRecommendationRationaleInput
): Promise<ExplainRecommendationRationaleOutput> {
  return explainRecommendationRationaleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainRecommendationRationalePrompt',
  input: {schema: ExplainRecommendationRationaleInputSchema},
  output: {schema: ExplainRecommendationRationaleOutputSchema},
  prompt: `You are an AI assistant that explains why an internship was recommended to a candidate.

  Candidate Profile: {{{candidateProfile}}}
  Internship Details: {{{internshipDetails}}}

  Explain in a concise sentence why this internship is a good match for the candidate:
  `,
});

const explainRecommendationRationaleFlow = ai.defineFlow(
  {
    name: 'explainRecommendationRationaleFlow',
    inputSchema: ExplainRecommendationRationaleInputSchema,
    outputSchema: ExplainRecommendationRationaleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
