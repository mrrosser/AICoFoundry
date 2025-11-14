
"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HackathonBanner } from "@/components/hackathon-banner";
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
            At AI CoFoundry, we empower people, organizations, and neighborhoods to use artificial intelligence for inclusive, real-world solutions
          </p>
          <div className="mt-8">
            <HackathonBanner />
          </div>
          <div className="mt-8">
            {/* The chatbot will be rendered by the script in the layout */}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
