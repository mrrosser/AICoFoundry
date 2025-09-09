"use server";

import * as z from "zod";
import { promises as fs } from "fs";
import path from "path";
import { answerUserQuestionsAboutAICF } from "@/ai/flows/answer-user-questions-about-aicf";
import { generateTractionToolGraphics } from "@/ai/flows/generate-traction-tool-graphics";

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

    const filePath = path.join(process.cwd(), 'contact_submissions.json');
    let submissions = [];

    try {
      const fileContent = await fs.readFile(filePath, 'utf-8');
      submissions = JSON.parse(fileContent);
    } catch (error: any) {
      if (error.code !== 'ENOENT') { // ENOENT means file does not exist, which is fine
        throw error;
      }
    }

    submissions.push(submission);
    await fs.writeFile(filePath, JSON.stringify(submissions, null, 2));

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

    const filePath = path.join(process.cwd(), 'hackathon_signups.json');
    let submissions = [];

    try {
      const fileContent = await fs.readFile(filePath, 'utf-8');
      submissions = JSON.parse(fileContent);
    } catch (error: any) {
      if (error.code !== 'ENOENT') {
        throw error;
      }
    }

    submissions.push(submission);
    await fs.writeFile(filePath, JSON.stringify(submissions, null, 2));

    return { success: true };
  } catch (error) {
    console.error("Error submitting hackathon signup:", error);
    return { success: false, error: "An error occurred while signing up." };
  }
}


// Ask Gemini Action
export async function askQuestionAboutAICF(question: string) {
  try {
    const result = await answerUserQuestionsAboutAICF({ question });
    return { answer: result.answer };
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
