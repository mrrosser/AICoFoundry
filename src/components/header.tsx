"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, buttonVariants } from "./ui/button";
import { Logo } from "./logo";
import { Linkedin, Menu, X } from "lucide-react";
import { ModeToggle } from "./mode-toggle";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Logo className="h-8 w-8 text-[#D4AF37]" />
          <span className="font-bold font-headline text-lg tracking-wider text-[#D4AF37]">
            AI COFOUNDRY
          </span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          <Link href="/demos" className={cn(buttonVariants({ variant: "ghost" }))}>Demos</Link>
          <Link href="https://substack.com/@aicof" target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "ghost" }))}>Blog</Link>
          <Link href="https://www.linkedin.com/company/ai-cofoundry/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}>
              <Linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
          </Link>
          <ModeToggle />
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[240px]">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between pb-4 border-b">
                   <Link href="/" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
                      <Logo className="h-6 w-6 text-[#D4AF37]" />
                      <span className="font-bold font-headline text-md tracking-wider text-[#D4AF37]">
                        AI COFOUNDRY
                      </span>
                    </Link>
                </div>
                <nav className="flex flex-col gap-4 mt-6">
                  <Link href="/demos" onClick={() => setIsMobileMenuOpen(false)} className={cn(buttonVariants({ variant: "ghost" }), "w-full justify-start")}>Demos</Link>
                  <Link href="https://substack.com/@aicof" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className={cn(buttonVariants({ variant: "ghost" }), "w-full justify-start")}>Blog</Link>
                  <Link href="https://www.linkedin.com/company/ai-cofoundry/posts/?feedView=all" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className={cn(buttonVariants({ variant: "ghost" }), "w-full justify-start")}>
                      <Linkedin className="h-5 w-5 mr-2" />
                      LinkedIn
                  </Link>
                </nav>
                <div className="mt-auto pt-4 border-t">
                  <ModeToggle />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
