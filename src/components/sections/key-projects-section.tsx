import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Badge } from "../ui/badge";

const projects = [
  {
    logoUrl: "https://placehold.co/200x200/000000/FFFFFF/png?text=CC",
    name: "Cobalt Creed",
    description: "An AI-driven platform for optimizing supply chain logistics, reducing costs and environmental impact for global enterprises.",
    cta: null,
    dataAiHint: "technology logo",
  },
  {
    logoUrl: "https://placehold.co/200x200/000000/FFFFFF/png?text=TAI",
    name: "TakeOff AI",
    description: "A generative AI suite for creative professionals, empowering artists and designers with powerful tools for asset creation and ideation.",
    cta: null,
    dataAiHint: "AI logo",
  },
  {
    logoUrl: "https://placehold.co/200x200/000000/FFFFFF/png?text=NN",
    name: "Neural NOLA",
    description: "A community-driven initiative aimed at fostering AI talent and innovation in the New Orleans tech ecosystem.",
    cta: "Learn More",
    dataAiHint: "community logo",
    isHackathon: true,
  },
];

export function KeyProjectsSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Key Projects Showcase</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Building the next generation of AI-powered ventures.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card key={project.name} className="flex flex-col bg-card/80">
              <CardHeader className="items-center">
                <Image
                  src={project.logoUrl}
                  alt={`${project.name} logo`}
                  width={100}
                  height={100}
                  className="rounded-lg mb-4"
                  data-ai-hint={project.dataAiHint}
                />
                <CardTitle className="font-headline text-center">{project.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow text-center">
                <p className="text-muted-foreground">{project.description}</p>
                {project.isHackathon && (
                  <div className="mt-4">
                    <Badge variant="secondary">Hackathon Event: Coming Soon!</Badge>
                  </div>
                )}
              </CardContent>
              {project.cta && (
                <CardFooter className="justify-center">
                  <Button variant="secondary">{project.cta}</Button>
                </CardFooter>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
