'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import getSFEmoji from '@/js/sf';

const SFEmojiContext = createContext('');

export function SFEmoji() {
  return <span>{useContext(SFEmojiContext)}</span>;
}

export function SFEmojiProvider({ initialEmoji, children }: { initialEmoji: string; children: React.ReactNode }) {
  const [emoji, setEmoji] = useState(initialEmoji);

  // A prerendered page may have been built at a different time of day.
  useEffect(() => {
    setEmoji(getSFEmoji());
  }, []);

  return (
    <SFEmojiContext value={emoji}>
      <link rel="icon" id="sf" href={`data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>${emoji}</text></svg>`} />
      {children}
    </SFEmojiContext>
  );
}
