'use server';

/**
 * @fileOverview This file defines an AI-powered chatbot flow for guiding users to the correct booking flow on the contact page.
 *
 * - aiDrivenContact - A function that processes user queries and recommends the appropriate booking flow.
 * - AIDrivenContactInput - The input type for the aiDrivenContact function, representing the user's query.
 * - AIDrivenContactOutput - The return type for the aiDrivenContact function, providing the recommended booking flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIDrivenContactInputSchema = z.object({
  query: z.string().describe('The user query about booking a consultation.'),
});
export type AIDrivenContactInput = z.infer<typeof AIDrivenContactInputSchema>;

const AIDrivenContactOutputSchema = z.object({
  recommendation: z.string().describe('The recommended booking flow based on the user query.'),
});
export type AIDrivenContactOutput = z.infer<typeof AIDrivenContactOutputSchema>;

export async function aiDrivenContact(input: AIDrivenContactInput): Promise<AIDrivenContactOutput> {
  return aiDrivenContactFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiDrivenContactPrompt',
  input: {schema: AIDrivenContactInputSchema},
  output: {schema: AIDrivenContactOutputSchema},
  prompt: `You are an AI assistant on the DevifAI contact page. Your task is to guide users to the correct booking flow based on their needs.

  Here are the available booking options:
  - "Get a Free Quote": For users who want a quick estimate for their project.
  - "Book a Free Consultation": For users who want to discuss their project in detail.

  Based on the user's query, recommend the most appropriate booking flow.

  User Query: {{{query}}}
  \nRecommendation: `,
});

const aiDrivenContactFlow = ai.defineFlow(
  {
    name: 'aiDrivenContactFlow',
    inputSchema: AIDrivenContactInputSchema,
    outputSchema: AIDrivenContactOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
