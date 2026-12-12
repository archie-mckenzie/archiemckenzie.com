import { getPost } from '@/posts';

export async function GET(_request: Request, context: RouteContext<'/api/markdown/[slug]'>) {
  const post = await getPost((await context.params).slug);
  if (!post) return new Response('Not found', { status: 404 });
  return new Response(post.source, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'X-Content-Type-Options': 'nosniff' },
  });
}
