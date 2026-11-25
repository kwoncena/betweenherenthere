/**
 * ROTATIONAL INDEX — the tracklist, as a record.
 * Select a chapter and the disc turns so that chapter sits under the needle.
 * Also holds the accessibility controls (sound, reduced motion) and the archive shortcut.
 */
import { useEffect, useRef, useState } from 'react';
import { chapters } from '../../content/chapters';
import { meta } from '../../content/copy';
import { AudioEngine } from '../../engine/AudioEngine';
import { experience, useExperience } from '../../engine/store';
import { goTo } from './navigation';
import './RotationalIndex.css';

const SEG = 360 / chapters.length;

export function RotationalIndex() {
  const open = useExperience((s) => s.indexOpen);
  const active = useExperience((s) => s.activeChapter);
  const activeIdx = Math.max(0, chapters.findIndex((c) => c.id === active));
  const [hover, setHover] = useState<number | null>(null);
  const shown = hover ?? activeIdx;
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && experience.set({ indexOpen: false });
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Rotate so the selected segment's centre sits at 12 o'clock.
  const rotation = -(shown * SEG + SEG / 2);

  return (
    <div className={`rindex ${open ? 'rindex--open' : ''}`} role="dialog" aria-modal="true" aria-label="Index" aria-hidden={!open}>
      <div className="rindex__top">
        <span className="t-label">{meta.title} — Index</span>
        <button ref={closeBtn} className="t-label rindex__close" onClick={() => experience.set({ indexOpen: false })} tabIndex={open ? 0 : -1}>
          Close
        </button>
      </div>

      <div className="rindex__body">
        <div className="rindex__disc-area">
          <span className="rindex__needle" aria-hidden="true" />
          <svg className="rindex__disc" viewBox="-110 -110 220 220" style={{ transform: `rotate(${rotation}deg)` }} aria-hidden="true">
            {chapters.map((c, i) => {
              const a0 = ((i * SEG - 90) * Math.PI) / 180;
              const a1 = (((i + 1) * SEG - 90) * Math.PI) / 180;
              const r = 100;
              const path = `M0 0 L${r * Math.cos(a0)} ${r * Math.sin(a0)} A${r} ${r} 0 0 1 ${r * Math.cos(a1)} ${r * Math.sin(a1)} Z`;
              const mid = ((i + 0.5) * SEG - 90) * (Math.PI / 180);
              return (
                <g key={c.id} className={`rindex__seg ${i === shown ? 'is-shown' : ''} side-${c.side}`}
                  onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onClick={() => goTo(c.id)}>
                  <path d={path} />
                  <text x={74 * Math.cos(mid)} y={74 * Math.sin(mid)} textAnchor="middle" dominantBaseline="middle"
                    transform={`rotate(${(i + 0.5) * SEG} ${74 * Math.cos(mid)} ${74 * Math.sin(mid)})`}>
                    {c.number}
                  </text>
                </g>
              );
            })}
            {Array.from({ length: 14 }, (_, i) => (
              <circle key={i} r={30 + i * 5} className="rindex__groove" />
            ))}
            <circle r="26" className="rindex__label" />
            <text className="rindex__label-text" textAnchor="middle" dominantBaseline="middle">BHT</text>
          </svg>
          <p className="rindex__now">
            <span className="t-label">Track {chapters[shown].number} / 06 · Side {chapters[shown].side}</span>
            <span className="rindex__now-title">{chapters[shown].title}</span>
            <span className="t-label rindex__now-sub">{chapters[shown].subtitle}</span>
          </p>
        </div>

        <nav className="rindex__list" aria-label="Chapters">
          {(['A', 'B'] as const).map((side) => (
            <div key={side} className="rindex__side">
              <p className="t-label rindex__side-label">Side {side} — {side === 'A' ? 'The Experience' : 'The Investigation'}</p>
              <ol>
                {chapters.filter((c) => c.side === side).map((c) => {
                  const i = chapters.indexOf(c);
                  return (
                    <li key={c.id}>
                      <button className={`rindex__item ${c.id === active ? 'is-active' : ''}`} onClick={() => goTo(c.id)}
                        onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
                        onFocus={() => setHover(i)} onBlur={() => setHover(null)} tabIndex={open ? 0 : -1}>
                        <span className="t-label">{c.number}</span>
                        <span>{c.title}</span>
                        <span className="t-label rindex__verb">{c.verb}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
          <button className="rindex__item rindex__archive" onClick={() => goTo('archive')} tabIndex={open ? 0 : -1}>
            <span className="t-label">→</span>
            <span>Archive / Credits / Artist</span>
          </button>
          <AccessibilityControls tabbable={open} />
        </nav>
      </div>
    </div>
  );
}

function AccessibilityControls({ tabbable }: { tabbable: boolean }) {
  const sound = useExperience((s) => s.sound);
  const reduced = useExperience((s) => s.reducedMotion);

  const toggleSound = async () => {
    const next = !sound;
    experience.set({ sound: next });
    if (next) await AudioEngine.start().catch(() => experience.set({ sound: false }));
    AudioEngine.setEnabled(next);
  };

  return (
    <div className="rindex__settings">
      <p className="t-label rindex__side-label">Settings</p>
      <label className="rindex__switch">
        <input type="checkbox" checked={sound} onChange={toggleSound} tabIndex={tabbable ? 0 : -1} />
        <span className="rindex__switch-ui" aria-hidden="true" />
        <span>Sound</span>
      </label>
      <label className="rindex__switch">
        <input type="checkbox" checked={reduced} onChange={() => experience.set({ reducedMotion: !reduced })} tabIndex={tabbable ? 0 : -1} />
        <span className="rindex__switch-ui" aria-hidden="true" />
        <span>Reduce motion</span>
      </label>
    </div>
  );
}
