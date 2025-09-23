
import { getSortedPostsData } from '@/lib/posts';
import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import type { Metadata } from 'next';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Blog | AI CoFoundry',
  description: 'Thoughts, news, and insights from the AI CoFoundry team on AI, venture building, and the future of technology.',
};


export default function Blog() {
  const allPostsData = getSortedPostsData();
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow py-20 sm:py-28">
        <div className="container">
          <div className="text-center mb-12">
            <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight">Our Blog</h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Thoughts, news, and insights from the AI CoFoundry team.
            </p>
          </div>
          <div className="grid gap-8 max-w-4xl mx-auto">
            {allPostsData.map(({ id, date, title, excerpt }) => (
              <Card key={id}>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">{title}</CardTitle>
                  <CardDescription>{date}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{excerpt}</p>
                  <Link href={`/blog/${id}`} legacyBehavior passHref>
                    <a className={cn(buttonVariants({ variant: "secondary" }))}>
                      Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
