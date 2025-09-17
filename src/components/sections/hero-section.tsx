import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="py-20 sm:py-32 md:py-40">
      <div className="container flex flex-col items-center gap-12">
        <div className="text-center">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-primary">
            Building the Future, Together.
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground">
            AI CoFoundry exists to uplift underrepresented founders by launching agentic AI ventures that drive automation. As a minority-owned platform rooted in New Orleans, we are building a new entrepreneurial model, one that trains the next generation of AI-native entrepreneurs, funds bold ideas, and ensures founders retain control of their IP and upside.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="#contact" passHref>
              <Button size="lg" variant="default">
                Start Your Project <ArrowRight className="ml-2" />
              </Button>
            </Link>
            <Link href="#what-we-do" passHref>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
        <div className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl">
           <Image
            src="https://picsum.photos/seed/community/1200/675"
            alt="Diverse group of people collaborating on technology"
            fill
            className="object-cover"
            data-ai-hint="diverse collaboration technology"
          />
        </div>
      </div>
    </section>
  );
}
