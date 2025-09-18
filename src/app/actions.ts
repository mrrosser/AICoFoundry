"use server";

import * as z from "zod";
import { answerUserQuestionsAboutAICF } from "@/ai/flows/answer-user-questions-about-aicf";
import { generateTractionToolGraphics } from "@/ai/flows/generate-traction-tool-graphics";
import { appendToStore } from "@/lib/local-store";

// Contact Form Action
const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function submitContactForm(values: z.infer<typeof contactFormSchema>) {
  try {
    const validatedData = contactFormSchema.parse(values);
    const submission = {
      ...validatedData,
      submittedAt: new Date().toISOString(),
    };
    await appendToStore('contact_submissions.json', submission);
    return { success: true };
  } catch (error) {
    console.error("Error submitting contact form:", error);
    return { success: false, error: "An error occurred." };
  }
}

// Hackathon Signup Action
const hackathonSignupSchema = z.object({
  email: z.string().email(),
});

export async function submitHackathonSignup(values: z.infer<typeof hackathonSignupSchema>) {
  try {
    const validatedData = hackathonSignupSchema.parse(values);
    const submission = {
      ...validatedData,
      submittedAt: new Date().toISOString(),
    };
    await appendToStore('hackathon_signups.json', submission);
    return { success: true };
  } catch (error) {
    console.error("Error submitting hackathon signup:", error);
    return { success: false, error: "An error occurred while signing up." };
  }
}

// Ask AI Action
export async function askQuestionAboutAICF(question: string) {
  try {
    const result = await answerUserQuestionsAboutAICF({ question });
    return result;
  } catch (error) {
    console.error("Error asking question:", error);
    return { error: "Failed to get an answer." };
  }
}

// Generate Traction Graphic Action
export async function generateGraphic(customerQuote: string, financialData: string) {
  try {
    const result = await generateTractionToolGraphics({ customerQuote, financialData });
    return { graphicDataUri: result.graphicDataUri };
  } catch (error) {
    console.error("Error generating graphic:", error);
    return { error: "Failed to generate graphic." };
  }
}
