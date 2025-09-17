import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Workflow, Rocket, Bot } from "lucide-react";

const services = [
  {
    icon: <Workflow className="w-10 h-10 text-primary" />,
    title: "Custom AI Workflows",
    description: "We design and implement bespoke AI-powered workflows to automate processes, enhance efficiency, and drive growth for your business.",
  },
  {
    icon: <Rocket className="w-10 h-10 text-primary" />,
    title: "AI Venture Studio",
    description: "From ideation to launch, we partner with founders to build and scale innovative AI-first startups, providing capital, expertise, and resources.",
  },
  {
    icon: <Bot className="w-10 h-10 text-primary" />,
    title: "Physical Automation & Robotics",
    description: "Leveraging cutting-edge robotics and AI, we develop intelligent automation solutions for the physical world, revolutionizing industries like manufacturing and logistics.",
  },
];

export function WhatWeDoSection() {
  return (
    <section id="what-we-do" className="py-20 sm:py-28 bg-card/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">What We Do</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We provide end-to-end solutions to bring your AI vision to life.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col items-center text-center p-6 border-2 border-transparent hover:border-primary transition-colors duration-300 transform hover:-translate-y-2">
              <CardHeader>
                {service.icon}
                <CardTitle className="font-headline mt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
