import '../stylesheet.css'
import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import { SFEmojiProvider } from '@/components/SFEmoji';
import getSFEmoji from '@/js/sf';
import { getLocales, GTProvider } from 'gt-next';
import { getLocale, getGT } from 'gt-next/server'

// Pages only vary by locale, so GT's region cookie isn't needed during rendering.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getLocales().map(locale => ({ locale }));
}

type LayoutProps = {
  children: React.ReactNode;
};

export async function generateMetadata(): Promise<Metadata> {
  const t = await getGT();
  const title = 'Archie McKenzie';
  const description = t`Founder of General Translation`;
  return {
    metadataBase: new URL('https://www.archiemckenzie.com'),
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
      <body>
        <ThemeProvider attribute="class" defaultTheme="system">
          <GTProvider>
            <SFEmojiProvider initialEmoji={getSFEmoji()}>
              {children}
            </SFEmojiProvider>
          </GTProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
