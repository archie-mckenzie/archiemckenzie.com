import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { cache } from 'react';
import { parse } from 'yaml';

const directory = path.join(process.cwd(), 'posts');

export const listPosts = cache(async () => {
  const files = await readdir(directory);
  return files.sort().reverse().flatMap(file => {
    const match = /^(\d{4}-\d{2}-\d{2})-([a-z0-9-]+)\.md$/.exec(file);
    return match ? [{ file, date: match[1], slug: match[2] }] : [];
  });
});

export const getPost = cache(async (slug: string) => {
  const post = (await listPosts()).find(entry => entry.slug === slug);
  if (!post) return null;
  const source = await readFile(path.join(directory, post.file), 'utf8');
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(source);
  const metadata = frontmatter ? parse(frontmatter[1]) : null;
  const subtitle = typeof metadata?.subtitle === 'string' ? metadata.subtitle.trim() : undefined;
  const content = frontmatter ? source.slice(frontmatter[0].length).trimStart() : source;
  const heading = /^# (.+)\r?\n?/.exec(content);
  if (!heading) throw new Error(`Missing title in ${post.file}`);
  const published = new Date(post.date).toLocaleDateString('en-US', {
    dateStyle: 'long', timeZone: 'UTC',
  });
  return { ...post, source, published, title: heading[1], subtitle, body: content.slice(heading[0].length) };
});
