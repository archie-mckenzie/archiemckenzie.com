import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { cache } from 'react';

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
  const heading = /^# (.+)\r?\n?/.exec(source);
  if (!heading) throw new Error(`Missing title in ${post.file}`);
  const published = new Date(post.date).toLocaleDateString('en-US', {
    dateStyle: 'long', timeZone: 'UTC',
  });
  return { ...post, source, published, title: heading[1], body: source.slice(heading[0].length) };
});
