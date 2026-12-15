import type { Metadata } from 'next';
import type { getPost } from './posts';

export function blogMetadata(post?: NonNullable<Awaited<ReturnType<typeof getPost>>>): Metadata {
  const title = `${post?.title ?? 'Blog'} · Archie McKenzie`;
  const description = post
    ? post.subtitle || post.body.trim().split(/\r?\n\s*\r?\n/)[0].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*`]/g, '')
    : 'Essays by Archie McKenzie.';
  const site = 'https://www.archiemckenzie.com';
  const image = new URL('/api/blog-card', site);
  if (post) image.searchParams.set('slug', post.slug);
  const images = [{ url: image.href, width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    openGraph: {
      title, description, images,
      url: `${site}/blog${post ? `/${post.slug}` : ''}`,
      ...(post ? { type: 'article', publishedTime: post.date, authors: ['Archie McKenzie'] } : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
