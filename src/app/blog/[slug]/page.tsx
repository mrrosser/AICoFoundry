import { getAllPostIds, getPostData } from '@/lib/posts';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  const paths = getAllPostIds();
  return paths.map(path => ({
    slug: path.params.id
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const postData = await getPostData(params.slug);
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const fullUrl = `${siteUrl}/blog/${params.slug}`;

    return {
      title: postData.title,
      description: postData.excerpt,
      openGraph: {
        title: postData.title,
        description: postData.excerpt,
        url: fullUrl,
        type: 'article',
        images: [
          {
            url: `${siteUrl}/og-image.png`, // A generic OG image for posts
            width: 1200,
            height: 630,
            alt: 'AI CoFoundry Blog Post',
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: postData.title,
        description: postData.excerpt,
        images: [`${siteUrl}/og-image.png`],
      },
      alternates: {
        canonical: fullUrl,
      },
    };
  }

export default async function Post({ params }: { params: { slug: string } }) {
  const postData = await getPostData(params.slug);
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow py-20 sm:py-28">
        <article className="container max-w-3xl prose lg:prose-xl dark:prose-invert">
          <header className="mb-8">
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight mb-4">{postData.title}</h1>
            <div className="flex items-center space-x-4 text-muted-foreground mb-4">
                <div className="flex items-center space-x-2">
                    <Avatar className="h-8 w-8">
                        <AvatarImage src={postData.authorImage} alt={postData.author} />
                        <AvatarFallback>{postData.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{postData.author}</span>
                </div>
                <span>•</span>
                <time dateTime={postData.date}>{postData.date}</time>
            </div>
            <div className="flex gap-2">
                {postData.tags?.map((tag: string) => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
            </div>
          </header>
          <Separator className="my-8" />
          <div className="prose-p:text-foreground/80 prose-headings:text-foreground" dangerouslySetInnerHTML={{ __html: postData.contentHtml }} />
        </article>
      </main>
      <Footer />
    </div>
  );
}
