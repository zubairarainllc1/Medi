'use server';

/**
 * @fileOverview Analyzes potential interactions between a user's current medications and a new medication.
 *
 * - analyzeMedicationInteraction - A function that analyzes the potential interactions between medications.
 * - MedicationInteractionInput - The input type for the analyzeMedicationInteraction function.
 * - MedicationInteractionOutput - The return type for the analyzeMedicationInteraction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MedicationInteractionInputSchema = z.object({
  currentMedications: z
    .string()
    .describe('A list of the user\'s current medications, comma separated.'),
  newMedication: z.string().describe('The name of the new medication.'),
});

export type MedicationInteractionInput = z.infer<
  typeof MedicationInteractionInputSchema
>;

const MedicationInteractionOutputSchema = z.object({
  interactionAnalysis: z
    .string()
    .describe(
      'An analysis of the potential interactions between the current medications and the new medication.'
    ),
});

export type MedicationInteractionOutput = z.infer<
  typeof MedicationInteractionOutputSchema
>;

export async function analyzeMedicationInteraction(
  input: MedicationInteractionInput
): Promise<MedicationInteractionOutput> {
  return analyzeMedicationInteractionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'medicationInteractionPrompt',
  input: {schema: MedicationInteractionInputSchema},
  output: {schema: MedicationInteractionOutputSchema},
  prompt: `You are a pharmacist. A user is asking about a new medication and its potential interactions with their existing medications.

      Analyze the potential interactions between the user's current medications and the new medication. Provide a detailed explanation of any potential risks or benefits.

      Current Medications: {{{currentMedications}}}
      New Medication: {{{newMedication}}}

      Interaction Analysis: `,
});

const analyzeMedicationInteractionFlow = ai.defineFlow(
  {
    name: 'analyzeMedicationInteractionFlow',
    inputSchema: MedicationInteractionInputSchema,
    outputSchema: MedicationInteractionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
