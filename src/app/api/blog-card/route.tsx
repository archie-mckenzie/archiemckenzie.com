import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { getPost } from '@/posts';

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get('slug');
  const post = slug ? await getPost(slug) : null;
  if (slug && !post) return new Response('Not found', { status: 404 });

  const font = await readFile(path.join(process.cwd(), 'node_modules/@fontsource/lora/files/lora-latin-600-normal.woff'));
  const title = post?.title ?? 'Blog';
  return new ImageResponse(
    <div style={{
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      width: '100%', height: '100%', padding: '70px 84px',
      background: '#fff', color: '#1c1917', fontFamily: 'Lora',
    }}>
      <div style={{ fontSize: 36 }}>Archie McKenzie</div>
      <div style={{ fontSize: title.length > 75 ? 58 : 86, letterSpacing: -2, lineHeight: 1.15 }}>
        {title}
      </div>
      <div style={{
        display: 'flex', justifyContent: 'space-between', borderTop: '2px solid #e8e6e3',
        paddingTop: 24, color: '#78716c', fontSize: 28,
      }}>
        <span>archiemckenzie.com</span>
        {post && <span>{post.published}</span>}
      </div>
    </div>,
    { width: 1200, height: 630, fonts: [{ name: 'Lora', data: font, weight: 600 }] },
  );
}
