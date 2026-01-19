
"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { runSocialOpsAction } from "@/app/actions";
import { Loader2, Play } from "lucide-react";
import ReactMarkdown from 'react-markdown';

export default function DemosPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleRun() {
    if (!input.trim()) return;
    setIsLoading(true);
    setOutput("");
    
    try {
      const result = await runSocialOpsAction(input);
      if (result.success) {
        setOutput(result.output);
      } else {
        setOutput(`Error: ${result.error}`);
      }
    } catch (err) {
      setOutput("An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container py-12">
        <h1 className="font-headline text-4xl font-bold mb-4 text-center">AI Agent Demos</h1>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Experience our SocialOps Orchestrator in action. This agent can plan social media posts, analyze engagement, and generate strategy reports.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle>SocialOps Orchestrator</CardTitle>
                    <CardDescription>
                        Describe a social media task (e.g., "Plan a week of LinkedIn posts for a coffee shop").
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Textarea 
                        placeholder="Enter your request here..." 
                        className="min-h-[200px]"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                </CardContent>
                <CardFooter>
                    <Button onClick={handleRun} disabled={isLoading || !input.trim()} className="w-full">
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Processing...
                            </>
                        ) : (
                            <>
                                <Play className="mr-2 h-4 w-4" />
                                Run Agent
                            </>
                        )}
                    </Button>
                </CardFooter>
            </Card>

            <Card className="flex flex-col h-full">
                <CardHeader>
                    <CardTitle>Agent Output</CardTitle>
                    <CardDescription>The agent's response will appear here.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow overflow-auto bg-muted/20 rounded-md p-4 min-h-[200px]">
                    {output ? (
                        <div className="prose dark:prose-invert max-w-none text-sm">
                            <ReactMarkdown>{output}</ReactMarkdown>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-full text-muted-foreground text-sm italic">
                            Waiting for input...
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
