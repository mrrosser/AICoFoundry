import Image from "next/image";

const founders = [
  {
    name: "Ray Burrows",
    title: "Chief Executive Officer",
    description: "Visionary leader with a PhD in AI and a passion for building transformative technologies.",
    imageUrl: "https://picsum.photos/seed/ray/400",
    dataAiHint: "man portrait"
  },
  {
    name: "Marcus Thorne",
    title: "Chief Technology Officer",
    description: "Expert in machine learning architecture and robotics, turning complex algorithms into real-world solutions.",
    imageUrl: "https://picsum.photos/seed/marcus/400",
    dataAiHint: "man portrait"
  },
  {
    name: "Will Hyams",
    title: "Head of Ventures",
    description: "Strategic thinker with a background in venture capital, dedicated to identifying and nurturing high-growth AI startups.",
    imageUrl: "https://picsum.photos/seed/will/400",
    dataAiHint: "man portrait professional"
  },
];

export function FoundersSection() {
  return (
    <section className="py-20 sm:py-28 bg-card/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Meet Our Founders</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            The architects of our vision and the driving force behind our success.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {founders.map((founder) => (
            <div key={founder.name} className="flex flex-col items-center text-center">
              <div className="relative w-40 h-40 mb-4">
                <Image
                  src={founder.imageUrl}
                  alt={`Portrait of ${founder.name}`}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-full border-4 border-primary"
                  data-ai-hint={founder.dataAiHint}
                />
              </div>
              <h3 className="font-headline text-xl font-bold">{founder.name}</h3>
              <p className="text-primary font-semibold">{founder.title}</p>
              <p className="mt-2 text-muted-foreground">{founder.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
