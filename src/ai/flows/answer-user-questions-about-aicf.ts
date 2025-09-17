'use server';
/**
 * @fileOverview A flow that answers user questions about AI CoFoundry.
 *
 * - answerUserQuestionsAboutAICF - A function that answers user questions about AI CoFoundry.
 * - AnswerUserQuestionsAboutAICFInput - The input type for the answerUserQuestionsAboutAICF function.
 * - AnswerUserQuestionsAboutAICFOutput - The return type for the answerUserQuestionsAboutAICF function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import fs from 'fs';
import path from 'path';

// Read the content of the knowledge base file.
const aboutAICFPath = path.join(process.cwd(), 'src', 'ai', 'data', 'about-aicf.md');
const aboutAICFContent = fs.readFileSync(aboutAICFPath, 'utf-8');


const AnswerUserQuestionsAboutAICFInputSchema = z.object({
  question: z.string().describe('The question to answer about AI CoFoundry.'),
});
export type AnswerUserQuestionsAboutAICFInput = z.infer<typeof AnswerUserQuestionsAboutAICFInputSchema>;

const AnswerUserQuestionsAboutAICFOutputSchema = z.object({
  answer: z.string().describe('The answer to the question about AI CoFoundry.'),
});
export type AnswerUserQuestionsAboutAICFOutput = z.infer<typeof AnswerUserQuestionsAboutAICFOutputSchema>;

export async function answerUserQuestionsAboutAICF(input: AnswerUserQuestionsAboutAICFInput): Promise<AnswerUserQuestionsAboutAICFOutput> {
  return answerUserQuestionsAboutAICFFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerUserQuestionsAboutAICFPrompt',
  input: {schema: AnswerUserQuestionsAboutAICFInputSchema},
  output: {schema: AnswerUserQuestionsAboutAICFOutputSchema},
  prompt: `You are an AI assistant for AI CoFoundry. Your role is to answer questions about the company based *only* on the information provided below. Do not make up information. If the answer is not in the provided text, say that you don't have that information.

Here is the information about AI CoFoundry:
---
${aboutAICFContent}
---

Now, please answer the following question:
{{question}}`,
});

const answerUserQuestionsAboutAICFFlow = ai.defineFlow(
  {
    name: 'answerUserQuestionsAboutAICFFlow',
    inputSchema: AnswerUserQuestionsAboutAICFInputSchema,
    outputSchema: AnswerUserQuestionsAboutAICFOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
