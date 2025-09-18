import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HackathonBanner } from "@/components/hackathon-banner";
import { HyperspeedHero } from "@/components/sections/hyperspeed-hero";


export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <HackathonBanner />
      <main className="flex-grow flex flex-col">
        <HyperspeedHero />
      </main>
      <Footer />
    </div>
  );
}
