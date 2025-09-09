import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="py-20 sm:py-32 md:py-40">
      <div className="container grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <p className="font-semibold text-primary tracking-wider mb-2">
            Turning ambitious ideas into reality, because AI equity belongs to the community, not just corporations.
          </p>
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-primary">
            Building the Future, Together.
          </h1>
          <p className="mt-6 max-w-2xl mx-auto lg:mx-0 text-lg text-muted-foreground">
            AI CoFoundry is your strategic partner in navigating the complexities of AI integration and venture creation. We turn ambitious ideas into market-leading realities.
          </p>
          <div className="mt-8 flex justify-center lg:justify-start gap-4">
            <Link href="#contact" passHref>
              <Button size="lg" variant="default">
                Start Your Project <ArrowRight className="ml-2" />
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>
        <div className="relative h-64 lg:h-auto lg:aspect-square rounded-2xl overflow-hidden shadow-2xl">
           <Image
            src="https://picsum.photos/seed/community/800/800"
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
