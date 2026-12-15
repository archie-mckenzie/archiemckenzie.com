import { getLocales } from 'gt-next';

// The blog only varies by locale, so GT's region cookie isn't needed here.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getLocales().map(locale => ({ locale }));
}

export default function BlogLayout({ children }: LayoutProps<'/[locale]/blog'>) {
  return children;
}
