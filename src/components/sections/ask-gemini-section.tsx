"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { askQuestionAboutAICF } from "@/app/actions";
import { Loader2, Sparkles } from "lucide-react";
import { Card, CardContent } from "../ui/card";

const formSchema = z.object({
  question: z.string().min(5, "Question must be at least 5 characters."),
});

export function AskGeminiSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      question: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    setAnswer(null);
    setError(null);
    try {
      const result = await askQuestionAboutAICF(values.question);
      if (result.answer) {
        setAnswer(result.answer);
      } else {
        throw new Error("Failed to get an answer.");
      }
    } catch (err) {
      setError("Sorry, I couldn't get an answer for that. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="py-20 sm:py-28 bg-card/50">
      <div className="container max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Ask a Question</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Have questions about AI CoFoundry? Get instant answers from our AI assistant.
          </p>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="question"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Your Question</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., What is the AI Venture Studio?" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Ask Gemini
            </Button>
          </form>
        </Form>
        
        {isSubmitting && (
           <div className="mt-8 text-center text-muted-foreground">
             Thinking...
           </div>
        )}

        {answer && (
          <Card className="mt-8 bg-background">
            <CardContent className="p-6">
              <p className="text-foreground">{answer}</p>
            </CardContent>
          </Card>
        )}

        {error && (
            <p className="mt-8 text-center text-destructive">{error}</p>
        )}
      </div>
    </section>
  );
}
