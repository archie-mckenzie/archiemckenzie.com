import Link from 'next/link';
import BackArrow from '@/components/BackArrow';
import PageControls from '@/components/PageControls';
import { getPost, listPosts } from '@/posts';

import { blogMetadata } from '@/blogMetadata';

export const metadata = blogMetadata();

export default async function Blog() {
  const posts = await Promise.all((await listPosts()).map(post => getPost(post.slug)));
  return <>
    <header>
      <Link className="subtle-link" href="/">← Archie McKenzie</Link>
      <h1 className="title">Blog</h1>
    </header>
    <main>
      <div>{posts.map(post => post && (
        <Link className="post-row" key={post.slug} href={`/blog/${post.slug}`}>
          <strong>{post.title}</strong>
          <time dateTime={post.date}>{post.published}</time>
        </Link>
      ))}</div>
      <div className="locale-control">
        <BackArrow />
        <PageControls source="tree/main/posts" />
      </div>
    </main>
  </>;
}
