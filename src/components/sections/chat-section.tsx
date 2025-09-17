"use client";

import { useState, useRef, useEffect } from "react";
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
import { askQuestionAboutAICF } from "@/app/actions";
import { Loader2, Send, User, Bot } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  question: z.string().min(1, "Question cannot be empty."),
});

type Message = {
  text: string;
  sender: "user" | "ai";
};

export function ChatSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      question: "",
    },
  });

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    const userMessage: Message = { text: values.question, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    form.reset();

    try {
      const result = await askQuestionAboutAICF(values.question);
      if (result.answer) {
        const aiMessage: Message = { text: result.answer, sender: "ai" };
        setMessages((prev) => [...prev, aiMessage]);
      } else {
        throw new Error("Failed to get an answer.");
      }
    } catch (err) {
      const errorMessage: Message = {
        text: "Sorry, I couldn't get an answer for that. Please try again.",
        sender: "ai",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col flex-grow h-full p-4 container mx-auto max-w-3xl">
      <div className="text-center my-8">
        <h1 className="font-agent text-4xl md:text-5xl font-bold tracking-tight uppercase">
          AI CoFoundry Agent
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Ask me anything about our mission, projects, and team.
        </p>
      </div>
      
      <ScrollArea className="flex-grow mb-4 pr-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={cn(
                "flex items-start gap-4",
                message.sender === "user" ? "justify-end" : ""
              )}
            >
              {message.sender === "ai" && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback><Bot className="h-5 w-5"/></AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  "rounded-lg p-3 max-w-md",
                  message.sender === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                )}
              >
                <p className="text-sm">{message.text}</p>
              </div>
              {message.sender === "user" && (
                 <Avatar className="h-8 w-8">
                    <AvatarFallback><User className="h-5 w-5"/></AvatarFallback>
                 </Avatar>
              )}
            </div>
          ))}
          {isSubmitting && (
            <div className="flex items-start gap-4">
              <Avatar className="h-8 w-8">
                <AvatarFallback><Bot className="h-5 w-5"/></AvatarFallback>
              </Avatar>
              <div className="rounded-lg p-3 bg-muted">
                 <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      
      <div className="mt-auto">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2">
            <FormField
              control={form.control}
              name="question"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormControl>
                    <Input placeholder="Ask about our AI Venture Studio..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="icon" className="shrink-0" disabled={isSubmitting}>
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
