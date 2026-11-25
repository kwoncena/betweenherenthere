/**
 * IMAGE SEQUENCE — near-identical photographs played back like film frames.
 * Analogy: a flipbook. The page is pinned while you scroll, and your scroll
 * flips through the frames — so the movement comes from the original photos,
 * not from generated graphics.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { pinnedProgress, useScrollFrame } from '../../engine/ScrollEngine';

interface Props {
  frames: string[];
  alt: string;
  label: string;
  /** Scroll length per frame, in viewport heights. */
  perFrame?: number;
  children?: ReactNode;
  className?: string;
}

export function ImageSequence({ frames, alt, label, perFrame = 0.45, children, className = '' }: Props) {
  const section = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState(0);
  const last = useRef(0);

  // Preload every frame so scrubbing never flickers.
  useEffect(() => {
    frames.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [frames]);

  useScrollFrame(() => {
    if (!section.current) return;
    const p = pinnedProgress(section.current);
    const i = Math.min(frames.length - 1, Math.floor(p * frames.length));
    if (i !== last.current) {
      last.current = i;
      setFrame(i);
    }
  });

  return (
    <div ref={section} className={`sequence ${className}`} style={{ height: `${100 + frames.length * perFrame * 100}vh` }}>
      <div className="sequence__sticky">
        <div className="sequence__stage">
          {frames.map((src, i) => (
            <img key={src} src={src} alt={i === 0 ? alt : ''} aria-hidden={i !== 0} className={i === frame ? 'is-on' : ''} loading="lazy" decoding="async" />
          ))}
        </div>
        <div className="sequence__meta wrap">
          <span className="t-label">Frame {String(frame + 1).padStart(2, '0')} / {String(frames.length).padStart(2, '0')}</span>
          <span className="sequence__ticks" aria-hidden="true">
            {frames.map((_, i) => <span key={i} className={i <= frame ? 'is-on' : ''} />)}
          </span>
          <span className="t-label t-dim">{label}</span>
        </div>
        {children}
      </div>
    </div>
  );
}
