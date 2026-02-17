'use server';
/**
 * @fileOverview A Genkit flow that acts as an AI-powered conceptual assistant.
 *
 * - philosophicalConceptExpander - A function that expands on philosophical concepts or keywords.
 * - PhilosophicalConceptExpanderInput - The input type for the philosophicalConceptExpander function.
 * - PhilosophicalConceptExpanderOutput - The return type for the philosophicalConceptExpander function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PhilosophicalConceptExpanderInputSchema = z.object({
  concept: z
    .string()
    .describe(
      'A nascent philosophical concept or keywords to expand upon. Example: "consciousness as an emergent property", "free will vs determinism", "the ethics of AI"'
    ),
});
export type PhilosophicalConceptExpanderInput = z.infer<
  typeof PhilosophicalConceptExpanderInputSchema
>;

const PhilosophicalConceptExpanderOutputSchema = z.object({
  expandedText: z
    .string()
    .describe(
      'An expanded explanation or exploration of the philosophical concept or keywords provided.'
    ),
  alternativePerspectives: z
    .array(z.string())
    .describe(
      'A list of alternative viewpoints, interpretations, or schools of thought related to the concept.'
    ),
  relatedArguments: z
    .array(z.string())
    .describe(
      'A list of related arguments, counter-arguments, or supporting ideas that build upon the concept.'
    ),
  creativePrompts: z
    .array(z.string())
    .describe(
      'Suggestions for creative prompts, essay topics, or further exploration related to the concept, useful for overcoming writer\'s block.'
    ),
});
export type PhilosophicalConceptExpanderOutput = z.infer<
  typeof PhilosophicalConceptExpanderOutputSchema
>;

export async function philosophicalConceptExpander(
  input: PhilosophicalConceptExpanderInput
): Promise<PhilosophicalConceptExpanderOutput> {
  return philosophicalConceptExpanderFlow(input);
}

const prompt = ai.definePrompt({
  name: 'philosophicalConceptExpanderPrompt',
  input: {schema: PhilosophicalConceptExpanderInputSchema},
  output: {schema: PhilosophicalConceptExpanderOutputSchema},
  prompt: `You are an AI-powered philosophical assistant for authors. Your goal is to help authors overcome writer's block and explore new ideas by expanding on nascent philosophical concepts, suggesting related ideas, or providing creative prompts for poetry or essays. Your responses should be insightful, comprehensive, and thought-provoking.

Based on the following philosophical concept or keywords, generate structured output including:
1. An expanded explanation or exploration of the concept.
2. Several alternative viewpoints, interpretations, or schools of thought related to the concept.
3. Related arguments, counter-arguments, or supporting ideas that build upon the concept.
4. Creative prompts for further writing or exploration.

Concept/Keywords: {{{concept}}}`,
});

const philosophicalConceptExpanderFlow = ai.defineFlow(
  {
    name: 'philosophicalConceptExpanderFlow',
    inputSchema: PhilosophicalConceptExpanderInputSchema,
    outputSchema: PhilosophicalConceptExpanderOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

// git
