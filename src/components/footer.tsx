
import { Linkedin, Instagram } from "lucide-react";
import Link from "next/link";
import { Button, buttonVariants } from "./ui/button";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="py-6 md:px-8 md:py-0 border-t border-border/40">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left">
            <p className="text-balance text-sm leading-loose text-muted-foreground">
            © {new Date().getFullYear()} AI CoFoundry. All rights reserved.
            </p>
            <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground">
                Terms of Service
            </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="https://www.linkedin.com/company/ai-cofoundry/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}>
              <Linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
          </Link>
          <Link href="https://www.instagram.com/ai_cofoundry?igsh=MWRkcTNvaWZzZTdoNQ%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}>
              <Instagram className="h-5 w-5" />
              <span className="sr-only">Instagram</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
