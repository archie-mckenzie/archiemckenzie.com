import Link from "next/link"

export default function BackArrow({ href = '/' }: { href?: string }) {
    const label = href === '/' ? 'Back to homepage' : 'Back to blog';
    return <Link className="theme-toggle subtle-link" href={href} aria-label={label} title={label}>←</Link>
}
