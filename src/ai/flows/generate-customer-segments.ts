'use server';

/**
 * @fileOverview AI-powered customer segmentation flow for gym members.
 *
 * - generateCustomerSegments - A function that generates customer segments based on member data.
 * - GenerateCustomerSegmentsInput - The input type for the generateCustomerSegments function.
 * - GenerateCustomerSegmentsOutput - The return type for the generateCustomerSegments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCustomerSegmentsInputSchema = z.object({
  memberData: z
    .string()
    .describe(
      'A string containing data about gym members, including their attendance, service utilization, and subscription types.'
    ),
});
export type GenerateCustomerSegmentsInput = z.infer<
  typeof GenerateCustomerSegmentsInputSchema
>;

const GenerateCustomerSegmentsOutputSchema = z.object({
  customerSegments: z
    .string()
    .describe(
      'A string containing a description of the identified customer segments.'
    ),
});
export type GenerateCustomerSegmentsOutput = z.infer<
  typeof GenerateCustomerSegmentsOutputSchema
>;

export async function generateCustomerSegments(
  input: GenerateCustomerSegmentsInput
): Promise<GenerateCustomerSegmentsOutput> {
  return generateCustomerSegmentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCustomerSegmentsPrompt',
  input: {schema: GenerateCustomerSegmentsInputSchema},
  output: {schema: GenerateCustomerSegmentsOutputSchema},
  prompt: `You are an expert marketing analyst specializing in customer segmentation for gyms.

You will analyze gym member data and identify distinct customer segments based on their attendance, service utilization, and subscription types.

Use the following member data to identify and describe the customer segments.

Member Data: {{{memberData}}}

Based on this data, create a detailed description of the different customer segments, including their characteristics and behaviors.
`,
});

const generateCustomerSegmentsFlow = ai.defineFlow(
  {
    name: 'generateCustomerSegmentsFlow',
    inputSchema: GenerateCustomerSegmentsInputSchema,
    outputSchema: GenerateCustomerSegmentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
