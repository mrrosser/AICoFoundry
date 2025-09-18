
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
import { Loader2, Send, UserCircle2, X } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { cn } from "@/lib/utils";
import { Logo } from "../logo";
import Image from 'next/image';

const formSchema = z.object({
  question: z.string().min(1, "Question cannot be empty."),
});

type MediaContent = {
  type: 'image' | 'video';
  url: string;
  alt: string;
}

type Message = {
  id: string;
  sender: "user" | "ai";
  content: Array<{
    type: 'text' | 'media';
    data: string | MediaContent;
  }>
};

function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

interface ChatSectionProps {
  onClose: () => void;
}

export function ChatSection({ onClose }: ChatSectionProps) {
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
    const userMessage: Message = {
      id: generateId(),
      sender: "user",
      content: [{ type: 'text', data: values.question }]
    };
    setMessages((prev) => [...prev, userMessage]);
    form.reset();

    try {
      const result = await askQuestionAboutAICF(values.question);
      
      if ('error' in result) {
        throw new Error(result.error);
      }

      const aiMessage: Message = {
        id: generateId(),
        sender: 'ai',
        content: []
      };

      if (result.type === 'answer') {
        aiMessage.content.push({ type: 'text', data: result.content });
      } else if (result.type === 'teamInfo') {
        result.content.forEach(item => {
          if (item.type === 'text') {
            aiMessage.content.push({ type: 'text', data: item.content });
          } else if (item.type === 'media') {
            aiMessage.content.push({ type: 'media', data: item.content });
          }
        });
      }
      
      setMessages((prev) => [...prev, aiMessage]);

    } catch (err) {
      const errorMessage: Message = {
        id: generateId(),
        sender: "ai",
        content: [{ type: 'text', data: "Sorry, I couldn't get an answer for that. Please try again." }]
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto px-4 flex flex-col h-[75vh] relative">
       <Button variant="ghost" size="icon" className="absolute top-0 right-4" onClick={onClose}>
        <X className="h-5 w-5" />
        <span className="sr-only">Close chat</span>
      </Button>
      <div className="text-center my-8">
        <h1 className="font-agent text-4xl md:text-5xl font-bold tracking-tight uppercase text-foreground">
          AI CoFoundry
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Ask me anything about our mission, projects, and team.
        </p>
      </div>
      
      <ScrollArea className="flex-grow mb-4 pr-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex items-start gap-4",
                message.sender === "user" ? "justify-end" : ""
              )}
            >
              {message.sender === "ai" && (
                <div className="h-8 w-8 shrink-0 bg-background rounded-full p-1 border">
                  <Logo className="h-full w-full" />
                </div>
              )}
              <div className="flex flex-col gap-2">
                {message.content.map((item, index) => (
                  <div
                    key={index}
                    className={cn(
                      "rounded-lg p-3 max-w-md",
                      message.sender === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    )}
                  >
                    {item.type === 'text' && (
                       <p className="text-sm">{item.data as string}</p>
                    )}
                    {item.type === 'media' && (
                      <div className="w-full">
                        {(item.data as MediaContent).type === 'image' ? (
                          <Image 
                            src={(item.data as MediaContent).url} 
                            alt={(item.data as MediaContent).alt}
                            width={400}
                            height={400}
                            className="rounded-md object-cover"
                          />
                        ) : (
                          <video src={(item.data as MediaContent).url} controls className="rounded-md w-full" />
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {message.sender === "user" && (
                 <Avatar className="h-8 w-8 shrink-0">
                    <AvatarFallback><UserCircle2 className="h-5 w-5"/></AvatarFallback>
                 </Avatar>
              )}
            </div>
          ))}
          {isSubmitting && (
            <div className="flex items-start gap-4">
              <div className="h-8 w-8 shrink-0 bg-background rounded-full p-1 border">
                <Logo className="h-full w-full" />
              </div>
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
