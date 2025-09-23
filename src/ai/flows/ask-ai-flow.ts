'use server';
/**
 * @fileOverview An AI flow to answer user questions about AI CoFoundry.
 *
 * - askAi - A function that takes a user's question and returns an answer.
 * - AskAiInput - The input type for the askAi function.
 * - AskAiOutput - The return type for the askAi function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import * as fs from 'fs';
import * as path from 'path';

const aboutFilePath = path.join(process.cwd(), 'src/ai/data/about-aicf.md');
const aboutAICF = fs.readFileSync(aboutFilePath, 'utf-8');

const AskAiInputSchema = z.object({
  question: z.string().describe('The user\'s question about AI CoFoundry.'),
});
export type AskAiInput = z.infer<typeof AskAiInputSchema>;

const AskAiOutputSchema = z.string().describe("The AI's answer to the user's question.");
export type AskAiOutput = z.infer<typeof AskAiOutputSchema>;

export async function askAi(input: AskAiInput): Promise<AskAiOutput> {
  return askAiFlow(input);
}

const prompt = ai.definePrompt({
  name: 'askAiPrompt',
  input: { schema: AskAiInputSchema },
  output: { schema: AskAiOutputSchema },
  prompt: `You are a helpful assistant for AI CoFoundry. Your role is to answer user questions based *only* on the information provided in the "About AI CoFoundry" document below. Do not make up information. If the answer is not in the document, say "I'm sorry, I don't have information about that."

About AI CoFoundry:
---
${aboutAICF}
---

User Question:
{{{question}}}
`,
});

const askAiFlow = ai.defineFlow(
  {
    name: 'askAiFlow',
    inputSchema: AskAiInputSchema,
    outputSchema: AskAiOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
