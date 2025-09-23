
"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HackathonBanner } from "@/components/hackathon-banner";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center">
        <div className="container text-center py-12">
           <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight">
            Talk to AI CoFoundry
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Have questions about AI CoFoundry? Our AI can help.
          </p>
          <div className="mt-8">
            <elevenlabs-convai agent-id="agent_3701k5f4rp0wf9jbze3pwte684pj"></elevenlabs-convai>
          </div>
          <div className="mt-8">
            <HackathonBanner />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
