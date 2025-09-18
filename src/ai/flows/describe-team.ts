'use server';
/**
 * @fileOverview A flow that provides information about the AI CoFoundry team, including rich media.
 *
 * - describeTeam - A function that returns details about the team.
 * - DescribeTeamOutput - The return type for the describeTeam function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MediaObjectSchema = z.object({
  type: z.enum(['image', 'video']),
  url: z.string().url(),
  alt: z.string().describe('A short, descriptive alt text for the media.'),
});

export const DescribeTeamOutputSchema = z.object({
  response: z.array(z.union([
    z.object({ type: z.literal('text'), content: z.string() }),
    z.object({ type: z.literal('media'), content: MediaObjectSchema })
  ])).describe('A structured response that can include text, images, or videos.'),
});
export type DescribeTeamOutput = z.infer<typeof DescribeTeamOutputSchema>;

export async function describeTeam(): Promise<DescribeTeamOutput> {
  return describeTeamFlow();
}

const describeTeamFlow = ai.defineFlow(
  {
    name: 'describeTeamFlow',
    outputSchema: DescribeTeamOutputSchema,
  },
  async () => {
    // In a real application, this data could come from a CMS or database.
    return {
      response: [
        {
          type: 'text',
          content: "Our team is composed of experts in AI, venture capital, and product development. We are passionate about helping founders succeed. Here are a few key members:"
        },
        {
          type: 'media',
          content: {
            type: 'image',
            url: 'https://picsum.photos/seed/person1/400/400',
            alt: 'Photo of Jane Doe, AI Specialist.'
          }
        },
        {
            type: 'media',
            content: {
              type: 'image',
              url: 'https://picsum.photos/seed/person2/400/400',
              alt: 'Photo of John Smith, Venture Partner.'
            }
        },
        {
            type: 'text',
            content: "We also have a short video introducing our mission and team culture."
        },
        {
            type: 'media',
            content: {
                type: 'video',
                url: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4',
                alt: 'A short video about the AI CoFoundry team and mission.'
            }
        }
      ]
    };
  }
);
