import Link from "next/link";
import { Button } from "./ui/button";
import { Logo } from "./logo";
import { Linkedin } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Logo />
          <span className="font-bold font-headline text-lg tracking-wider text-primary">
            AI COFOUNDRY
          </span>
        </Link>
        <div className="flex items-center gap-2">
           <Link href="/blog" passHref>
            <Button variant="ghost">Blog</Button>
          </Link>
          <Link href="#contact" passHref>
            <Button>Contact Us</Button>
          </Link>
          <Link href="https://www.linkedin.com/company/ai-cofoundry/posts/?feedView=all" passHref target="_blank">
            <Button variant="ghost" size="icon">
              <Linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
