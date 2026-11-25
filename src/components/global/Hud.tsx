/**
 * PERSISTENT COMPONENTS — the quiet interface that stays with the visitor.
 *
 *  top-left      B / H / T wordmark (returns to the beginning)
 *  top-right     Index (opens the rotational index)
 *  bottom-left   Rotating record + current track label (chapter progress)
 *  bottom-right  Sound toggle with a live waveform
 */
import { useRef } from 'react';
import { chapters } from '../../content/chapters';
import { AudioEngine } from '../../engine/AudioEngine';
import { useScrollFrame } from '../../engine/ScrollEngine';
import { experience, useExperience } from '../../engine/store';
import { goTo } from './navigation';
import './Hud.css';

export function Hud() {
  const entered = useExperience((s) => s.entered);
  const active = useExperience((s) => s.activeChapter);
  const chapter = chapters.find((c) => c.id === active);

  return (
    <div className={`hud ${entered ? 'hud--visible' : ''}`}>
      <button className="hud__wordmark t-label" onClick={() => goTo('top')} aria-label="Between Here and There — return to the beginning">
        B / H / T
      </button>

      <button
        className="hud__index t-label"
        onClick={() => experience.set({ indexOpen: true })}
        aria-haspopup="dialog"
      >
        Index
      </button>

      <ChapterProgress label={chapter ? `${chapter.number} — ${chapter.title}` : active === 'archive' ? 'Archive' : '00 — Threshold'}
        side={chapter ? `Side ${chapter.side}` : ''} />

      <SoundToggle />
    </div>
  );
}

/** A small record that turns as you scroll; its ring fills with page progress. */
function ChapterProgress({ label, side }: { label: string; side: string }) {
  const disc = useRef<HTMLDivElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const angle = useRef(0);

  useScrollFrame((f) => {
    const reduced = experience.get().reducedMotion;
    angle.current += reduced ? 0 : f.velocity * f.dt * 0.35 + 0.012 * f.dt;
    if (disc.current) disc.current.style.transform = `rotate(${angle.current}deg)`;
    if (ring.current) ring.current.style.strokeDashoffset = String(100 - f.progress * 100);
  });

  return (
    <button className="hud__record" onClick={() => experience.set({ indexOpen: true })} aria-label={`Current chapter: ${label}. Open index.`}>
      <span className="hud__disc-wrap">
        <svg className="hud__ring" viewBox="0 0 36 36" aria-hidden="true">
          <circle cx="18" cy="18" r="16" pathLength="100" className="hud__ring-bg" />
          <circle ref={ring} cx="18" cy="18" r="16" pathLength="100" className="hud__ring-fg" />
        </svg>
        <span ref={disc} className="hud__disc" aria-hidden="true" />
      </span>
      <span className="hud__track">
        <span className="t-label">{label}</span>
        <span className="t-label hud__side">{side}</span>
      </span>
    </button>
  );
}

function SoundToggle() {
  const sound = useExperience((s) => s.sound);
  const bars = useRef<HTMLSpanElement>(null);

  useScrollFrame((f) => {
    const el = bars.current;
    if (!el) return;
    const level = AudioEngine.level();
    const kids = el.children;
    for (let i = 0; i < kids.length; i++) {
      const wobble = Math.sin(f.time / (160 + i * 40) + i) * 0.5 + 0.5;
      const h = sound ? 0.18 + level * (0.5 + wobble * 0.6) + f.energy * 0.4 : 0.12;
      (kids[i] as HTMLElement).style.transform = `scaleY(${Math.min(1, h)})`;
    }
  });

  const toggle = async () => {
    const next = !experience.get().sound;
    experience.set({ sound: next });
    if (next) {
      try {
        await AudioEngine.start();
      } catch {
        experience.set({ sound: false });
        return;
      }
    }
    AudioEngine.setEnabled(next);
  };

  return (
    <button className="hud__sound" onClick={toggle} aria-pressed={sound} aria-label={sound ? 'Turn sound off' : 'Turn sound on'}>
      <span ref={bars} className="hud__bars" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => <span key={i} />)}
      </span>
      <span className="t-label">{sound ? 'Sound on' : 'Sound off'}</span>
    </button>
  );
}
