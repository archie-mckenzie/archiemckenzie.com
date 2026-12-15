import '../stylesheet.css'
import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import SFFavicon from '@/components/SFFavicon';
import getSFEmoji from '@/js/sf';
import { GTProvider } from 'gt-next';
import { getLocale, getGT } from 'gt-next/server'

type LayoutProps = {
  children: React.ReactNode;
};

export async function generateMetadata(): Promise<Metadata> {
  const t = await getGT();
  const title = 'Archie McKenzie';
  const description = t`Founder of General Translation`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function Layout({ children }: LayoutProps) {
  const locale = await getLocale();
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <SFFavicon initialEmoji={getSFEmoji()} />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system">
          <GTProvider>
            {children}
          </GTProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
