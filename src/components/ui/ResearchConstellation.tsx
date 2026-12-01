/**
 * RESEARCH CONSTELLATION — the original mood board as a research artifact.
 * Each marker points to a group of references and what the work took from them.
 * Click a marker (or a category in the list) to zoom in and read the observation.
 */
import { useState } from 'react';

interface Spot {
  id: string;
  label: string;
  x: number;
  y: number;
  note: string;
}

export function ResearchConstellation({ image, spots, alt }: { image: string; spots: Spot[]; alt: string }) {
  const [active, setActive] = useState<number | null>(null);
  const spot = active !== null ? spots[active] : null;
  const zoom = spot ? 2.1 : 1;
  const tx = spot ? 50 - spot.x : 0;
  const ty = spot ? 50 - spot.y : 0;

  return (
    <div className="constellation">
      <div className="constellation__view">
        <div className="constellation__board" style={{ transform: `scale(${zoom}) translate(${tx}%, ${ty}%)` }}>
          <img src={image} alt={alt} loading="lazy" />
          {spots.map((s, i) => (
            <button
              key={s.id}
              className={`constellation__spot ${active === i ? 'is-on' : ''}`}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
              onClick={() => setActive(active === i ? null : i)}
              aria-label={`${String(i + 1).padStart(2, '0')} ${s.label}`}
              aria-pressed={active === i}
            >
              <span>{String(i + 1).padStart(2, '0')}</span>
            </button>
          ))}
        </div>
        {spot && (
          <div className="constellation__note" aria-live="polite">
            <span className="t-label">{String(active! + 1).padStart(2, '0')} — {spot.label}</span>
            <p>{spot.note}</p>
            <button className="t-label" onClick={() => setActive(null)}>Zoom out</button>
          </div>
        )}
      </div>
      <ol className="constellation__index">
        {spots.map((s, i) => (
          <li key={s.id}>
            <button className={active === i ? 'is-on' : ''} onClick={() => setActive(active === i ? null : i)}>
              <span className="t-label">{String(i + 1).padStart(2, '0')}</span>
              <span>{s.label}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
