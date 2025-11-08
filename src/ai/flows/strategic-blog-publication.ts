'use server';

/**
 * @fileOverview An AI agent for generating draft blog articles.
 *
 * - generateBlogDraft - A function that generates a draft blog article.
 * - GenerateBlogDraftInput - The input type for the generateBlogDraft function.
 * - GenerateBlogDraftOutput - The return type for the generateBlogDraft function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBlogDraftInputSchema = z.object({
  topic: z.string().describe('The topic of the blog article.'),
  keywords: z.string().describe('Comma separated keywords for SEO optimization.'),
  tone: z.string().describe('The tone of the article (e.g., professional, casual, informative).'),
});
export type GenerateBlogDraftInput = z.infer<typeof GenerateBlogDraftInputSchema>;

const GenerateBlogDraftOutputSchema = z.object({
  title: z.string().describe('The title of the blog article.'),
  content: z.string().describe('The content of the blog article.'),
});
export type GenerateBlogDraftOutput = z.infer<typeof GenerateBlogDraftOutputSchema>;

export async function generateBlogDraft(input: GenerateBlogDraftInput): Promise<GenerateBlogDraftOutput> {
  return generateBlogDraftFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBlogDraftPrompt',
  input: {schema: GenerateBlogDraftInputSchema},
  output: {schema: GenerateBlogDraftOutputSchema},
  prompt: `You are an expert blog writer specializing in software development topics. You will generate a draft blog article based on the provided topic, keywords, and tone.\n\nTopic: {{{topic}}}\nKeywords: {{{keywords}}}\nTone: {{{tone}}}\n\nArticle:`,
});

const generateBlogDraftFlow = ai.defineFlow(
  {
    name: 'generateBlogDraftFlow',
    inputSchema: GenerateBlogDraftInputSchema,
    outputSchema: GenerateBlogDraftOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
