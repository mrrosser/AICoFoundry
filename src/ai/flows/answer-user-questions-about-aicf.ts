/**
 * @fileOverview A flow that answers user questions about AI CoFoundry.
 * It acts as a router, delegating to specialized flows based on user intent.
 *
 * - answerUserQuestionsAboutAICF - A function that answers user questions about AI CoFoundry.
 * - AnswerUserQuestionsAboutAICFInput - The input type for the answerUserQuestionsAboutAICF function.
 * - AnswerUserQuestionsAboutAICFOutput - The return type for the answerUserQuestionsAboutAICF function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import fs from 'fs';
import path from 'path';
import { describeTeam, DescribeTeamOutput, DescribeTeamOutputSchema } from './describe-team';

// Read the content of the knowledge base file.
const aboutAICFPath = path.join(process.cwd(), 'src', 'ai', 'data', 'about-aicf.md');
const aboutAICFContent = fs.readFileSync(aboutAICFPath, 'utf-8');


export const AnswerUserQuestionsAboutAICFInputSchema = z.object({
  question: z.string().describe('The question to answer about AI CoFoundry.'),
});
export type AnswerUserQuestionsAboutAICFInput = z.infer<typeof AnswerUserQuestionsAboutAICFInputSchema>;

const TeamInfoOutputSchema = z.object({
  type: z.literal('teamInfo'),
  content: DescribeTeamOutputSchema.shape.response,
});

export const AnswerUserQuestionsAboutAICFOutputSchema = z.union([
    z.object({ type: z.literal('answer'), content: z.string().describe('The plain text answer to the question.') }),
    TeamInfoOutputSchema,
]);
export type AnswerUserQuestionsAboutAICFOutput = z.infer<typeof AnswerUserQuestionsAboutAICFOutputSchema>;


export async function answerUserQuestionsAboutAICF(input: AnswerUserQuestionsAboutAICFInput): Promise<AnswerUserQuestionsAboutAICFOutput> {
  return answerUserQuestionsAboutAICFFlow(input);
}

const routingPrompt = ai.definePrompt({
    name: 'userQuestionRouter',
    input: { schema: AnswerUserQuestionsAboutAICFInputSchema },
    output: {
        schema: z.object({
            intent: z.enum(['team', 'general']).describe('The user\'s intent. Choose "team" if they are asking about the people, founders, or team members. Otherwise, choose "general".'),
        }),
    },
    prompt: `Analyze the user's question and determine their intent.

Question: {{question}}`,
});


const generalQAPrompt = ai.definePrompt({
  name: 'generalQAPrompt',
  input: {schema: AnswerUserQuestionsAboutAICFInputSchema},
  output: {schema: z.object({ answer: z.string() }) },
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
  async (input) => {
    const { output: routingOutput } = await routingPrompt(input);
    const intent = routingOutput?.intent;

    if (intent === 'team') {
        const teamInfo = await describeTeam();
        return { type: 'teamInfo', content: teamInfo.response };
    }
    
    // Default to general question answering
    const { output: qaOutput } = await generalQAPrompt(input);
    return { type: 'answer', content: qaOutput?.answer ?? "I'm sorry, I couldn't process that request." };
  }
);
