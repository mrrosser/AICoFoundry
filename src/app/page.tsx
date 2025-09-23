
"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HackathonBanner } from "@/components/hackathon-banner";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <HackathonBanner />
      <main className="flex-grow flex items-center justify-center">
        <div className="container text-center">
          <elevenlabs-convai agent-id="agent_3701k5f4rp0wf9jbze3pwte684pj"></elevenlabs-convai>
        </div>
      </main>
      <Footer />
    </div>
  );
}
