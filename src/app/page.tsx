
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
           <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight max-w-4xl mx-auto leading-tight">
            At AI CoFoundry, we empower people, organizations, and neighborhoods to use artificial intelligence for inclusive, real-world solutions.
          </h1>
          
          <div className="mt-12 flex flex-col items-center gap-6">
            {!showChatbot ? (
              <Chatbot onShowChatbot={() => setShowChatbot(true)} />
            ) : (
              <div className="min-h-[100px]">
                <elevenlabs-convai agent-id="agent_1601k5cqxf90ee3av4tnpejx3kn9"></elevenlabs-convai>
                <Script src="https://unpkg.com/@elevenlabs/convai-widget-embed" strategy="lazyOnload" />
              </div>
            )}
            
            <HackathonBanner />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
