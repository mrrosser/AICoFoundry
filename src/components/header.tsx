import Link from "next/link";
import { Button } from "./ui/button";
import { Logo } from "./logo";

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
        <Link href="#contact" passHref>
          <Button>Contact Us</Button>
        </Link>
      </div>
    </header>
  );
}
