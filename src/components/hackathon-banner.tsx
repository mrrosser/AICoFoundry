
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
import { Loader2, Mail, Calendar, MapPin, Coffee } from "lucide-react";
import Link from "next/link";

const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email." }),
});

export function HackathonBanner() {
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
          description: "We'll send you a reminder closer to the date.",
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
    <div className="sticky top-14 z-40 bg-primary text-primary-foreground shadow-md w-full">
      <div className="container flex flex-col items-center justify-center gap-6 py-6 text-center">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold font-headline">Join us for Coffee & AI Morning</h2>
          <p className="mt-2 text-primary-foreground/90">
            An open, friendly session to demystify AI, share real-world examples, and explore how technology can build smarter, more inclusive communities in New Orleans.
          </p>
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>Thurs, 6th Nov, 2025</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>Nieux Society, 2040 St Charles Ave</span>
          </div>
          <div className="flex items-center gap-2">
            <Coffee className="h-4 w-4" />
            <span>Coffee & doughnuts provided</span>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2 w-full max-w-sm">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormControl>
                    <Input 
                      placeholder="your.email@example.com" 
                      {...field} 
                      className="bg-primary-foreground/10 border-primary-foreground/20 placeholder:text-primary-foreground/50 text-primary-foreground h-9 focus-visible:ring-primary-foreground"
                    />
                  </FormControl>
                  <FormMessage className="text-xs text-destructive-foreground" />
                </FormItem>
              )}
            />
            <Button type="submit" variant="secondary" size="sm" className="shrink-0" disabled={isSubmitting}>
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Mail className="h-4 w-4" />
              )}
              <span className="ml-2 hidden sm:inline">Notify Me</span>
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
