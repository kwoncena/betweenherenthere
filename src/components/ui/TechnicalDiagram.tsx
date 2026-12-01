/**
 * TECHNICAL DIAGRAM — installation anatomy, seen from above.
 * Fan on one wall, convex mirror on the adjacent wall, visitor in the room.
 * Hover / focus a step in the system list to highlight it in the drawing.
 */
import { useState } from 'react';

interface Step {
  n: string;
  name: string;
  tool: string;
  text: string;
}

export function TechnicalDiagram({ steps }: { steps: Step[] }) {
  const [hi, setHi] = useState<string | null>(null);
  const on = (name: string) => (hi === null || hi === name ? 'is-on' : 'is-dim');

  return (
    <div className="diagram">
      <svg className="diagram__svg" viewBox="0 0 400 300" role="img"
        aria-label="Plan view: the hologram fan on the left wall projects an image; a convex mirror on the adjacent wall reflects it; the observer stands in the room between them.">
        {/* walls: an inside corner */}
        <path d="M30 20 L30 280 M30 20 L380 20" className="diagram__wall" />
        <text x="36" y="292" className="diagram__small">WALL A</text>
        <text x="330" y="14" className="diagram__small">WALL B</text>

        {/* sound + image (off-site) */}
        <g className={on('Sound')}>
          <rect x="300" y="226" width="78" height="26" rx="2" className="diagram__box" />
          <text x="339" y="243" textAnchor="middle" className="diagram__small">01 SOUND</text>
        </g>
        <g className={on('Image')}>
          <rect x="300" y="262" width="78" height="26" rx="2" className="diagram__box" />
          <text x="339" y="279" textAnchor="middle" className="diagram__small">02 IMAGE</text>
        </g>
        <path d="M300 266 C200 266 120 240 48 140" className={`diagram__signal ${on('Image')}`} />

        {/* fan */}
        <g className={on('Apparatus')}>
          <line x1="30" y1="110" x2="30" y2="170" className="diagram__fan" />
          <circle cx="30" cy="140" r="4" className="diagram__dot" />
          <text x="40" y="104" className="diagram__label">03 FAN</text>
          {/* light field */}
          <path d="M30 110 L120 120 L120 160 L30 170 Z" className="diagram__field" />
        </g>

        {/* mirror */}
        <g className={on('Reflection')}>
          <path d="M175 20 Q210 32 245 20" className="diagram__mirror" />
          <text x="182" y="48" className="diagram__label">04 MIRROR</text>
        </g>

        {/* observer + sightlines */}
        <g className={on('Observer')}>
          <circle cx="190" cy="200" r="7" className="diagram__observer" />
          <text x="202" y="214" className="diagram__label">05 OBSERVER</text>
          <line x1="190" y1="200" x2="34" y2="140" className="diagram__sight" />
          <line x1="190" y1="200" x2="210" y2="26" className="diagram__sight" />
          <line x1="210" y1="26" x2="34" y2="140" className="diagram__sight diagram__sight--bounce" />
        </g>
      </svg>

      <ol className="diagram__steps">
        {steps.map((s) => (
          <li key={s.n}>
            <button onMouseEnter={() => setHi(s.name)} onMouseLeave={() => setHi(null)} onFocus={() => setHi(s.name)} onBlur={() => setHi(null)}
              className={hi === s.name ? 'is-on' : ''}>
              <span className="t-label">{s.n} / {s.name}</span>
              <span className="diagram__tool">{s.tool}</span>
              <span className="diagram__text">{s.text}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
