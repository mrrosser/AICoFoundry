
"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HackathonBanner } from "@/components/hackathon-banner";
import { AskAiSection } from "@/components/ask-ai-section";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <HackathonBanner />
      <main className="flex-grow flex items-center justify-center">
        <div className="container text-center">
          <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight">
            Welcome to AI CoFoundry
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We uplift underrepresented founders by launching agentic AI ventures that drive automation.
          </p>
          <AskAiSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
