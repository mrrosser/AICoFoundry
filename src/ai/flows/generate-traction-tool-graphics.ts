'use server';

/**
 * @fileOverview An AI tool to generate graphics for the traction tool section of the landing page.
 *
 * - generateTractionToolGraphics - A function that generates graphics based on customer quote and financial data.
 * - GenerateTractionToolGraphicsInput - The input type for the generateTractionToolGraphics function.
 * - GenerateTractionToolGraphicsOutput - The return type for the generateTractionToolGraphics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTractionToolGraphicsInputSchema = z.object({
  customerQuote: z.string().describe('A quote from a happy customer.'),
  financialData: z.string().describe('Recent financial information to be visualized.'),
});
export type GenerateTractionToolGraphicsInput = z.infer<typeof GenerateTractionToolGraphicsInputSchema>;

const GenerateTractionToolGraphicsOutputSchema = z.object({
  graphicDataUri: z.string().describe('A data URI containing the generated graphic image.'),
});
export type GenerateTractionToolGraphicsOutput = z.infer<typeof GenerateTractionToolGraphicsOutputSchema>;

export async function generateTractionToolGraphics(input: GenerateTractionToolGraphicsInput): Promise<GenerateTractionToolGraphicsOutput> {
  return generateTractionToolGraphicsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTractionToolGraphicsPrompt',
  input: {schema: GenerateTractionToolGraphicsInputSchema},
  output: {schema: GenerateTractionToolGraphicsOutputSchema},
  prompt: `You are an expert marketing graphic designer specializing in creating compelling visuals for landing pages.

You will generate a graphic based on the customer quote and financial data provided.
The graphic should be visually appealing and highlight the key information in an easily digestible format.

Customer Quote: {{{customerQuote}}}
Financial Data: {{{financialData}}}

Output the graphic as a data URI.
`,
});

const generateTractionToolGraphicsFlow = ai.defineFlow(
  {
    name: 'generateTractionToolGraphicsFlow',
    inputSchema: GenerateTractionToolGraphicsInputSchema,
    outputSchema: GenerateTractionToolGraphicsOutputSchema,
  },
  async input => {
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {
          text: `Generate a visually appealing graphic for a landing page traction tool section, showcasing the following customer quote: ${input.customerQuote}. Also display this financial data: ${input.financialData}.`,
        },
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    if (!media || !media.url) {
      throw new Error('No graphic was generated.');
    }

    return { graphicDataUri: media.url };
  }
);
