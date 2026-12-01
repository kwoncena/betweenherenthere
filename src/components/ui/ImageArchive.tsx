/**
 * IMAGE ARCHIVE — the full documentation, filterable like a contact sheet.
 * Every photograph keeps its original filename and a short observation.
 */
import { useEffect, useState } from 'react';
import type { ArchiveCategory, Photo } from '../../content/media';

const FILTERS: { id: ArchiveCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'image', label: 'Image' },
  { id: 'reflection', label: 'Reflection' },
  { id: 'observer', label: 'Observer' },
  { id: 'apparatus', label: 'Apparatus' },
  { id: 'process', label: 'Process' },
];

export function ImageArchive({ photos }: { photos: Photo[] }) {
  const [filter, setFilter] = useState<ArchiveCategory | 'all'>('all');
  const [open, setOpen] = useState<number | null>(null);
  const list = [...photos]
    .filter((p) => filter === 'all' || p.category === filter || (filter === 'reflection' && p.category === 'observer'))
    .sort((a, b) => a.file.localeCompare(b.file));

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % list.length));
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + list.length) % list.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, list.length]);

  const current = open !== null ? list[open] : null;

  return (
    <div className="archive">
      <div className="archive__filters" role="group" aria-label="Filter documentation">
        {FILTERS.map((f) => (
          <button key={f.id} className={`t-label ${filter === f.id ? 'is-on' : ''}`} onClick={() => setFilter(f.id)} aria-pressed={filter === f.id}>
            {f.label}
          </button>
        ))}
        <span className="t-label t-dim">{list.length} items</span>
      </div>

      <ul className="archive__grid">
        {list.map((p, i) => (
          <li key={p.id} className={p.orientation === 'portrait' ? 'is-portrait' : ''}>
            <button onClick={() => setOpen(i)} aria-label={`Open ${p.file}: ${p.caption}`}>
              <img src={p.srcSmall} alt={p.alt} loading="lazy" decoding="async" />
              <span className="archive__meta">
                <span className="t-label">{p.file}</span>
                <span className="t-label t-dim">{p.category}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.file} onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={current.alt} />
            <figcaption>
              <span className="t-label">{current.file} — {current.category}</span>
              <span>{current.caption}</span>
              <span className="lightbox__nav">
                <button className="t-label" onClick={() => setOpen((open! - 1 + list.length) % list.length)}>← Prev</button>
                <button className="t-label" onClick={() => setOpen(null)} autoFocus>Close</button>
                <button className="t-label" onClick={() => setOpen((open! + 1) % list.length)}>Next →</button>
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
