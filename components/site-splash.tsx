'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export function SiteSplash() {
  const pathname = usePathname();
  const [showSplash] = useState(() => pathname !== '/');
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'revealing' | 'hidden'>('visible');

  useEffect(() => {
    if (!showSplash) return;
    if (!window.location.hash) window.scrollTo(0, 0);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const timer = window.setTimeout(() => setPhase('hidden'), 0);
      return () => window.clearTimeout(timer);
    }

    const exitTimer = window.setTimeout(() => setPhase('exiting'), 1200);
    const revealTimer = window.setTimeout(() => setPhase('revealing'), 1650);
    const removeTimer = window.setTimeout(() => setPhase('hidden'), 1950);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(revealTimer);
      window.clearTimeout(removeTimer);
    };
  }, [showSplash]);

  if (!showSplash || phase === 'hidden') return null;

  return (
    <div className={`site-splash${phase === 'exiting' ? ' site-splash-exiting' : ''}${phase === 'revealing' ? ' site-splash-revealing' : ''}`} role="status" aria-label="Loading Indian Infotech">
      <Image src="/indian-infotech-logo.png" alt="Indian Infotech" width={340} height={56} sizes="min(52vw, 340px)" priority />
    </div>
  );
}
