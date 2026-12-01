/**
 * BROCHURE VIEWER — the circular printed publication, turned by hand.
 * Drag (or use the arrow keys / buttons) to rotate. The passage under the
 * pointer at the top is the one you're "reading".
 *
 * TODO(cara): when you have scans of the real brochure, replace the drawn
 * disc with them (see docs/CONTENT-TODO.md).
 */
import { useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { meta } from '../../content/copy';

interface Passage {
  label: string;
  text: string;
}

export function BrochureViewer({ passages }: { passages: Passage[] }) {
  const [angle, setAngle] = useState(0);
  const drag = useRef<{ start: number; startAngle: number } | null>(null);
  const disc = useRef<HTMLDivElement>(null);
  const seg = 360 / passages.length;
  // Which passage is under the pointer at 12 o'clock.
  const current = ((Math.round(-angle / seg) % passages.length) + passages.length) % passages.length;

  const pointerAngle = (e: RPointerEvent) => {
    const r = disc.current!.getBoundingClientRect();
    return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
  };

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { start: pointerAngle(e), startAngle: angle };
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    setAngle(drag.current.startAngle + (pointerAngle(e) - drag.current.start));
  };
  const onUp = () => {
    if (!drag.current) return;
    drag.current = null;
    setAngle((a) => Math.round(a / seg) * seg); // settle on the nearest passage
  };
  const step = (dir: number) => setAngle((a) => Math.round(a / seg) * seg - dir * seg);

  return (
    <div className="brochure">
      <span className="brochure__pointer" aria-hidden="true" />
      <div
        ref={disc}
        className="brochure__disc"
        style={{ transform: `rotate(${angle}deg)`, transition: drag.current ? 'none' : undefined }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        role="slider"
        tabIndex={0}
        aria-label="Rotate the publication"
        aria-valuemin={1}
        aria-valuemax={passages.length}
        aria-valuenow={current + 1}
        aria-valuetext={`${passages[current].label}: ${passages[current].text}`}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') step(1);
          if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') step(-1);
        }}
      >
        <svg viewBox="-120 -120 240 240" aria-hidden="true">
          <defs>
            {passages.map((_, i) => {
              const a = i * seg - 90 - seg / 2 + 4;
              const b = (i + 1) * seg - 90 - seg / 2 - 4;
              const p = (deg: number, r: number) => `${r * Math.cos((deg * Math.PI) / 180)},${r * Math.sin((deg * Math.PI) / 180)}`;
              return <path key={i} id={`bro-arc-${i}`} d={`M${p(a, 101)} A101,101 0 0,1 ${p(b, 101)}`} />;
            })}
          </defs>
          <circle r="118" className="brochure__paper" />
          <circle r="86" className="brochure__inner" />
          {Array.from({ length: 60 }, (_, i) => {
            const d = (i * 6 * Math.PI) / 180;
            const long = i % 10 === 0;
            return <line key={i} x1={Math.cos(d) * 112} y1={Math.sin(d) * 112} x2={Math.cos(d) * (long ? 104 : 109)} y2={Math.sin(d) * (long ? 104 : 109)} className="brochure__tick" />;
          })}
          {passages.map((p, i) => (
            <text key={p.label} className="brochure__arc-text">
              <textPath href={`#bro-arc-${i}`} startOffset="50%" textAnchor="middle">{String(i + 1).padStart(2, '0')} {p.label.toUpperCase()}</textPath>
            </text>
          ))}
          {[0, 30, 60, 90, 120, 150].map((r) => (
            <ellipse key={r} rx="56" ry="20" transform={`rotate(${r})`} className="brochure__petal" />
          ))}
          <text y="-6" textAnchor="middle" className="brochure__title">BETWEEN</text>
          <text y="12" textAnchor="middle" className="brochure__title">HERE &amp; THERE</text>
          <text y="28" textAnchor="middle" className="brochure__byline">{meta.artist.toUpperCase()} — {meta.year}</text>
        </svg>
      </div>
      <div className="brochure__reading" aria-live="polite">
        <span className="t-label">{String(current + 1).padStart(2, '0')} / {passages[current].label}</span>
        <span className="t-accent brochure__passage">{passages[current].text}</span>
      </div>
      <div className="brochure__controls">
        <button className="t-label" onClick={() => step(-1)}>↺ Rotate</button>
        <span className="t-label t-dim">{Math.round(((angle % 360) + 360) % 360)}°</span>
        <button className="t-label" onClick={() => step(1)}>Rotate ↻</button>
      </div>
    </div>
  );
}
