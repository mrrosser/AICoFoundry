import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HackathonBanner } from "@/components/hackathon-banner";
import { ChatSection } from "@/components/sections/chat-section";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <HackathonBanner />
      <main className="flex-grow flex items-center justify-center">
        <ChatSection />
      </main>
      <Footer />
    </div>
  );
}
