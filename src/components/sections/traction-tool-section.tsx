"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { generateGraphic } from "@/app/actions";
import { Loader2, Wand2 } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";

const customerQuote = `"AI CoFoundry transformed our operations. Their custom workflow solution increased our efficiency by 40% in just three months."`;
const financialData = "Q2 Revenue Growth: +25% | New Ventures Launched: 3 | Active Users: 100k+";

export function TractionToolSection() {
  const [isLoading, setIsLoading] = useState(false);
  const [graphicUrl, setGraphicUrl] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setGraphicUrl(null);
    try {
      const result = await generateGraphic(customerQuote, financialData);
      if (result.graphicDataUri) {
        setGraphicUrl(result.graphicDataUri);
      } else {
        throw new Error(result.error || "Failed to generate graphic.");
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Could not generate the graphic. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-20 sm:py-28">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Proven Traction</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We deliver tangible results that speak for themselves.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <Card className="bg-card/80 p-6">
            <CardHeader>
              <CardTitle className="font-headline text-primary">Customer Success Story</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <blockquote className="border-l-4 border-primary pl-4 italic text-lg">
                {customerQuote}
              </blockquote>
              <div>
                <h4 className="font-semibold font-headline">Key Financials:</h4>
                <p className="text-muted-foreground">{financialData}</p>
              </div>
              <Button onClick={handleGenerate} disabled={isLoading} className="w-full sm:w-auto">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Generate Visual
              </Button>
            </CardContent>
          </Card>
          <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-border aspect-video bg-card/50 p-4">
            {isLoading ? (
              <div className="text-center text-muted-foreground">
                <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
                <p className="mt-4">Generating your graphic...</p>
              </div>
            ) : graphicUrl ? (
              <div className="relative w-full h-full">
                <Image
                  src={graphicUrl}
                  alt="Generated Traction Graphic"
                  layout="fill"
                  objectFit="contain"
                  className="rounded-md"
                />
              </div>
            ) : (
              <div className="text-center text-muted-foreground">
                <p>Click "Generate Visual" to see our AI in action.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
