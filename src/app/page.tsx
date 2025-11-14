
"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HackathonBanner } from "@/components/hackathon-banner";
import { Chatbot } from "@/components/chatbot";
import Script from "next/script";

export default function Home() {
  const [showChatbot, setShowChatbot] = useState(false);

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
            {!showChatbot ? (
              <Chatbot onShowChatbot={() => setShowChatbot(true)} />
            ) : (
              <>
                <elevenlabs-convai agent-id="agent_1601k5cqxf90ee3av4tnpejx3kn9"></elevenlabs-convai>
                <Script src="https://unpkg.com/@elevenlabs/convai-widget-embed" strategy="lazyOnload" />
              </>
            )}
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
