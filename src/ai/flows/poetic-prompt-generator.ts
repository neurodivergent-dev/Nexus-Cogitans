'use server';
/**
 * @fileOverview A Genkit flow for generating creative poetic prompts or initial lines of poetry based on philosophical themes or keywords.
 *
 * - poeticPromptGenerator - A function that generates poetic inspiration.
 * - PoeticPromptGeneratorInput - The input type for the poeticPromptGenerator function.
 * - PoeticPromptGeneratorOutput - The return type for the poeticPromptGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PoeticPromptGeneratorInputSchema = z.object({
  themesOrKeywords: z
    .string()
    .describe('Philosophical themes or keywords to inspire the poetry.'),
});
export type PoeticPromptGeneratorInput = z.infer<
  typeof PoeticPromptGeneratorInputSchema
>;

const PoeticPromptGeneratorOutputSchema = z.object({
  output: z
    .string()
    .describe('The generated poetic prompt or initial lines of poetry.'),
});
export type PoeticPromptGeneratorOutput = z.infer<
  typeof PoeticPromptGeneratorOutputSchema
>;

export async function poeticPromptGenerator(
  input: PoeticPromptGeneratorInput
): Promise<PoeticPromptGeneratorOutput> {
  return poeticPromptGeneratorFlow(input);
}

const poeticPromptGeneratorPrompt = ai.definePrompt({
  name: 'poeticPromptGeneratorPrompt',
  input: {schema: PoeticPromptGeneratorInputSchema},
  output: {schema: PoeticPromptGeneratorOutputSchema},
  prompt: `You are a creative assistant specializing in philosophical poetry. Given the following themes or keywords, generate a creative poetic prompt or a few initial lines of poetry that would inspire an author to write a philosophical poem.

The generated output should be focused on inspiring philosophical reflection and poetic expression.

Themes/Keywords: {{{themesOrKeywords}}}`,
});

const poeticPromptGeneratorFlow = ai.defineFlow(
  {
    name: 'poeticPromptGeneratorFlow',
    inputSchema: PoeticPromptGeneratorInputSchema,
    outputSchema: PoeticPromptGeneratorOutputSchema,
  },
  async input => {
    const {output} = await poeticPromptGeneratorPrompt(input);
    return output!;
  }
);

// git
