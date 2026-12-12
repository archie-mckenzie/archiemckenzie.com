import { withGTConfig } from 'gt-next/config'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
    reactStrictMode: true,
    async rewrites() {
        return { beforeFiles: [
            { source: '/blog/:slug.md', destination: '/api/markdown/:slug' },
        ] };
    },
};

export default withGTConfig(nextConfig);
