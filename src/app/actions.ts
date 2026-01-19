"use server";

import * as z from "zod";
import { appendToStore } from "@/lib/local-store";
import { appendToGoogleSheet } from "@/lib/google-sheets";
import { runWorkflow } from "@/ai/social-ops-agent";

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
    
    // First, save to the local JSON file
    await appendToStore('hackathon_signups.json', submission);

    // Then, attempt to save to Google Sheets
    try {
      if (
        process.env.GOOGLE_SHEET_ID &&
        process.env.GOOGLE_SHEET_NAME &&
        process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
        process.env.GOOGLE_PRIVATE_KEY
      ) {
        await appendToGoogleSheet([submission.submittedAt, submission.email]);
      } else {
        console.warn("Google Sheets environment variables are not set. Skipping sync.");
      }
    } catch (sheetError) {
      // Log the error but don't fail the entire operation
      // The primary data store (JSON file) has succeeded.
      console.error("Error syncing to Google Sheets:", sheetError);
    }

    return { success: true };
  } catch (error) {
    console.error("Error submitting hackathon signup:", error);
    return { success: false, error: "An error occurred while signing up." };
  }
}

// SocialOps Agent Action
export async function runSocialOpsAction(input: string) {
  // Debug: Check if API key is loaded (without revealing it)
  if (!process.env.OPENAI_API_KEY) {
    console.error("OPENAI_API_KEY is missing in server environment variables.");
    return { success: false, error: "Server Configuration Error: API Key missing." };
  }

  try {
    const result = await runWorkflow({ input_as_text: input });
    return { success: true, output: result.output_text };
  } catch (error: any) {
    console.error("Error running SocialOps agent:", error);
    // Return the actual error message to the frontend for debugging
    return { 
      success: false, 
      error: error.message || "Failed to run agent workflow due to an unexpected error." 
    };
  }
}
