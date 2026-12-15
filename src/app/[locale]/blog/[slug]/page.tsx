import Link from 'next/link';
import { notFound } from 'next/navigation';
import Markdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import BackArrow from '@/components/BackArrow';
import PageControls from '@/components/PageControls';
import { getPost, listPosts } from '@/posts';
import { blogMetadata } from '@/blogMetadata';

type Props = PageProps<'/[locale]/blog/[slug]'>;

export async function generateStaticParams() {
  return (await listPosts()).map(({ slug }) => ({ slug }));
}

const components: Components = {
  a({ node, href, ...props }) {
    const url = URL.parse(href ?? '', 'https://archiemckenzie.com');
    if (url?.hostname && !['archiemckenzie.com', 'www.archiemckenzie.com'].includes(url.hostname)) {
      return <a {...props} href={href} target="_blank" rel="noopener noreferrer" />;
    }
    return <a {...props} href={href} />;
  },
};

export async function generateMetadata({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  return blogMetadata(post);
}

export default async function Article({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  return <>
    <header>
      <Link className="subtle-link" href="/blog">← Blog</Link>
      <h1 className="title">{post.title}</h1>
      {post.subtitle && <p className="post-subtitle">{post.subtitle}</p>}
      <div className="post-meta">
        <time dateTime={post.date}>{post.published}</time>
      </div>
    </header>
    <main>
      <article lang="en"><Markdown components={components} remarkPlugins={[remarkGfm]}>{post.body}</Markdown></article>
      <div className="locale-control">
        <BackArrow href="/blog" />
        <PageControls source={`blob/main/posts/${post.file}`} />
      </div>
    </main>
  </>;
}
