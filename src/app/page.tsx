import { Header } from "@/components/header";
import { HeroSection } from "@/components/sections/hero-section";
import { WhatWeDoSection } from "@/components/sections/what-we-do-section";
import { KeyProjectsSection } from "@/components/sections/key-projects-section";
import { FoundersSection } from "@/components/sections/founders-section";
import { ContactSection } from "@/components/sections/contact-section";
import { AskGeminiSection } from "@/components/sections/ask-gemini-section";
import { Footer } from "@/components/footer";
import { TractionToolSection } from "@/components/sections/traction-tool-section";
import { HackathonBanner } from "@/components/hackathon-banner";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <HackathonBanner />
      <main className="flex-grow">
        <HeroSection />
        <WhatWeDoSection />
        <FoundersSection />
        <KeyProjectsSection />
        <TractionToolSection />
        <ContactSection />
        <AskGeminiSection />
      </main>
      <Footer />
    </div>
  );
}
