'use client';

import { useEffect, useRef } from 'react';
import styles from './heximedia.module.css';

type HeroVideoProps = {
  src: string;
  poster: string;
  width: number;
  height: number;
};

export function AdsLauncherHeroVideo({ src, poster, width, height }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    void video.play().catch(() => {
      // The poster remains visible if autoplay is blocked.
    });
  }, []);

  return (
    <video ref={videoRef} className={styles.heroVideo} width={width} height={height} poster={poster}
      controls muted loop playsInline preload="none"
      aria-label="Medicine and orange juice campaigns on factory displays">
      <source src={src} type="video/mp4" />
    </video>
  );
}
