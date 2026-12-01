/**
 * RADIAL REVEAL — photographs appear through rotating segments,
 * like the four blades of the hologram fan sweeping the image into existence.
 */
import { useRef } from 'react';
import { clamp01, elementProgress, useScrollFrame } from '../../engine/ScrollEngine';
import { experience } from '../../engine/store';
import type { Photo } from '../../content/media';

interface Props {
  photo: Photo;
  className?: string;
  /** Number of "blades". */
  blades?: number;
  sizes?: string;
  eager?: boolean;
}

export function RadialReveal({ photo, className = '', blades = 4, sizes = '100vw', eager }: Props) {
  const el = useRef<HTMLDivElement>(null);

  useScrollFrame(() => {
    const node = el.current;
    if (!node) return;
    if (experience.get().reducedMotion) {
      node.style.setProperty('--sweep', '1');
      return;
    }
    // Fully revealed by the time the image is ~45% up the screen.
    const t = clamp01((elementProgress(node) - 0.05) / 0.4);
    node.style.setProperty('--sweep', t.toFixed(3));
  });

  return (
    <div ref={el} className={`radial-reveal ${className}`} style={{ ['--blades' as string]: blades }}>
      <img
        src={photo.src}
        srcSet={`${photo.srcSmall} 1000w, ${photo.src} 2400w`}
        sizes={sizes}
        alt={photo.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </div>
  );
}
