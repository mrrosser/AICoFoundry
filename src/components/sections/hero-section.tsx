import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="py-20 sm:py-32 md:py-40">
      <div className="container text-center">
        <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter bg-gradient-to-b from-primary via-yellow-200 to-primary text-transparent bg-clip-text">
          Building the Future, Together.
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
          AI CoFoundry is your strategic partner in navigating the complexities of AI integration and venture creation. We turn ambitious ideas into market-leading realities.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" variant="default">
            Start Your Project <ArrowRight className="ml-2" />
          </Button>
          <Button size="lg" variant="outline">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}
