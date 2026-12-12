import Link from 'next/link';
import { notFound } from 'next/navigation';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import PageControls from '@/components/PageControls';
import { getPost } from '@/posts';

type Props = PageProps<'/[locale]/blog/[slug]'>;

export async function generateMetadata({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  return { title: `${post.title} · Archie McKenzie` };
}

export default async function Article({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  return <>
    <header>
      <Link className="subtle-link" href="/blog">← Blog</Link>
      <h1 className="title">{post.title}</h1>
      <div className="post-meta">
        <time dateTime={post.date}>{post.published}</time>
      </div>
    </header>
    <main>
      <article lang="en"><Markdown remarkPlugins={[remarkGfm]}>{post.body}</Markdown></article>
      <div className="locale-control"><PageControls source={`blob/main/posts/${post.file}`} /></div>
    </main>
  </>;
}
