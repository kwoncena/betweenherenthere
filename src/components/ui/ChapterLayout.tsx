/**
 * CHAPTER LAYOUT — the room each chapter lives in.
 * Handles the id (for navigation), the atmosphere (tone), the soft fade from
 * the previous room's colour, and the small "track" header.
 */
import type { ReactNode } from 'react';
import type { Chapter, Tone } from '../../content/chapters';
import './ui.css';

const toneBg: Record<Tone, string> = {
  void: 'var(--void)',
  depth: '#08112a',
  cobalt: 'var(--depth)',
  mist: 'var(--mist)',
  silver: '#dde3ea',
};

interface Props {
  chapter?: Chapter;
  id?: string;
  tone: Tone;
  previousTone?: Tone;
  className?: string;
  children: ReactNode;
  label?: string;
}

export function ChapterLayout({ chapter, id, tone, previousTone, className = '', children, label }: Props) {
  return (
    <section
      id={id ?? chapter?.id}
      data-chapter={id ?? chapter?.id}
      className={`chapter tone-${tone} ${className}`}
      style={{ ['--prev-bg' as string]: previousTone ? toneBg[previousTone] : toneBg[tone] }}
      aria-label={label ?? (chapter ? `${chapter.number} — ${chapter.title}` : undefined)}
    >
      {previousTone && previousTone !== tone && <div className="chapter__fade" aria-hidden="true" />}
      {children}
    </section>
  );
}

/** "SIDE A / TRACK 02 — PROPAGATION" style header with a hairline. */
export function TrackHeader({ chapter, kicker }: { chapter: Chapter; kicker?: string }) {
  return (
    <header className="track-header wrap">
      <span className="t-label">{kicker ?? `Side ${chapter.side} / Track ${chapter.number} — ${chapter.title}`}</span>
      <span className="t-label t-dim">{chapter.subtitle}</span>
    </header>
  );
}

/** Consistent research annotation: FIG. 001 — TITLE / metadata. */
export function FigureCaption({ fig, title, meta, children }: { fig?: string; title: string; meta?: string; children?: ReactNode }) {
  return (
    <figcaption className="figcap">
      <span className="t-label">{fig ? `${fig} — ` : ''}{title}</span>
      {meta && <span className="t-label t-dim">{meta}</span>}
      {children && <span className="figcap__note">{children}</span>}
    </figcaption>
  );
}
