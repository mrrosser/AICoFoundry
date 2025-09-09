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
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { submitHackathonSignup } from "@/app/actions";
import { Loader2, Mail } from "lucide-react";

const formSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

export function HackathonSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const result = await submitHackathonSignup(values);
      if (result.success) {
        toast({
          title: "You're on the list!",
          description: "We'll notify you as soon as registration opens.",
        });
        form.reset();
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Something went wrong.",
        description: "Could not process your signup. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="hackathon" className="py-20 sm:py-28 bg-card/50">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center bg-primary text-primary-foreground p-8 md:p-12 rounded-2xl shadow-xl">
          <div>
            <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Coming Soon: AI Hackathon</h2>
            <p className="mt-4 text-lg text-primary-foreground/80">
              Join us for the first AI Hackathon in New Orleans! A weekend of innovation, collaboration, and building the future of AI.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-semibold font-headline">Be the first to know when registration opens!</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="flex-grow">
                      <FormControl>
                        <Input 
                          placeholder="your.email@example.com" 
                          {...field} 
                          className="bg-primary-foreground/10 border-primary-foreground/20 placeholder:text-primary-foreground/50 text-primary-foreground focus-visible:ring-primary-foreground"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" variant="secondary" className="shrink-0" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Mail className="mr-2 h-4 w-4" />
                  )}
                  Notify Me
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
