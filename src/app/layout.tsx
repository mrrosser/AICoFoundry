import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/components/theme-provider';
import { InteractiveBackground } from '@/components/interactive-background';
import { Montserrat, Literata, Orbitron } from 'next/font/google';
import Script from 'next/script';

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat',
});

const literata = Literata({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-literata',
});

const orbitron = Orbitron({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-orbitron',
});


const siteConfig = {
  name: "AI CoFoundry",
  url: "https://aicofoundry.com", // Replace with your actual domain
  description: "AI CoFoundry exists to uplift underrepresented founders by launching agentic AI ventures that drive automation. We are building the future of AI by empowering a diverse community of founders.",
  ogImage: "https://aicofoundry.com/og-image.png", // Replace with your actual OG image URL
  links: {
    linkedin: "https://www.linkedin.com/company/ai-cofoundry/",
  }
}

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: ["AI", "Venture Capital", "Startups", "Automation", "Entrepreneurship", "New Orleans"],
  authors: [{ name: "AI CoFoundry", url: siteConfig.url }],
  creator: "AI CoFoundry",
  
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@aicofoundry", // Replace with your actual Twitter handle
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/images/centered-logo.png" sizes="any" />
      </head>
      <body className={cn(
          'font-body antialiased min-h-screen',
          montserrat.variable,
          literata.variable,
          orbitron.variable
        )}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative min-h-screen">
            <InteractiveBackground />
            <div className="relative z-10">
              {children}
            </div>
          </div>
          <Toaster />
        </ThemeProvider>
        <Script src="https://cmdxledfxpyadrwjpvw1xl0df.agent.pa.smyth.ai/static/embodiment/chatBot/chatbot-v2.js"></Script>
    <Script id="smyth-agent-init">
        {`
        ChatBot.init({
            domain: 'cmdxledfxpyadrwjpvw1xl0df.agent.pa.smyth.ai',
            isChatOnly: false,
            
            allowAttachments: false,
            introMessage: 'Hello, how can I assist you today?',
        });
        `}
    </Script>
      </body>
    </html>
  );
}
