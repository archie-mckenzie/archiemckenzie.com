'use client';

import { useLayoutEffect } from 'react';
import getSFEmoji from '@/js/sf';

function applySFEmoji(emoji: string) {
  document.documentElement.dataset.sf = emoji;

  const icon = document.querySelector<HTMLLinkElement>('link#sf') ?? document.createElement('link');
  icon.id = 'sf';
  icon.rel = 'icon';
  icon.type = 'image/svg+xml';
  icon.sizes = 'any';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${emoji}</text></svg>`;
  icon.href = 'data:image/svg+xml,' + encodeURIComponent(svg);
  document.head.append(icon);
}

export function SFEmojiScript() {
  // Switching locales can remount <html> without executing inline scripts again.
  useLayoutEffect(() => {
    if (!document.documentElement.dataset.sf) applySFEmoji(getSFEmoji());
  }, []);

  // Run while parsing the HTML, before the browser can paint the page content.
  const script = `(${applySFEmoji.toString()})((${getSFEmoji.toString()})());`;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

export function SFEmoji() {
  return <>
    <span className="sf-day">🌁</span>
    <span className="sf-night">🌉</span>
  </>;
}
