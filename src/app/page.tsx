
"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HackathonBanner } from "@/components/hackathon-banner";
import { ChatSection } from "@/components/sections/chat-section";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <HackathonBanner />
      <main className="flex-grow flex items-center justify-center">
        {chatOpen ? (
          <ChatSection onClose={() => setChatOpen(false)} />
        ) : (
          <div className="text-center">
            <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight">
              Welcome to AI CoFoundry
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              We uplift underrepresented founders by launching agentic AI ventures that drive automation.
            </p>
            <Button size="lg" className="mt-8" onClick={() => setChatOpen(true)}>
              <MessageSquare className="mr-2 h-5 w-5" />
              Ask our AI
            </Button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
