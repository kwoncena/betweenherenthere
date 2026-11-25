/**
 * 00 — THE THRESHOLD
 * Standing outside the exhibition before going in. A single point of light;
 * the visitor chooses sound or silence. On entering, the point becomes a line,
 * the line begins to rotate, and the image appears — like the fan switching on.
 */
import { useEffect, useState } from 'react';
import { meta, threshold } from '../../content/copy';
import { AudioEngine } from '../../engine/AudioEngine';
import { experience, useExperience } from '../../engine/store';
import './ExperienceGate.css';

type Phase = 'waiting' | 'activating' | 'gone';

export function ExperienceGate() {
  const [phase, setPhase] = useState<Phase>('waiting');
  const reduced = useExperience((s) => s.reducedMotion);

  useEffect(() => {
    document.body.classList.toggle('is-gated', phase !== 'gone');
  }, [phase]);

  const enter = (withSound: boolean) => {
    window.scrollTo(0, 0);
    experience.set({ sound: withSound });
    if (withSound) {
      AudioEngine.start()
        .then(() => AudioEngine.setEnabled(experience.get().sound))
        .catch(() => experience.set({ sound: false }));
    }
    setPhase('activating');
    window.setTimeout(() => {
      setPhase('gone');
      experience.set({ entered: true });
    }, reduced ? 50 : 2600);
  };

  if (phase === 'gone') return null;

  return (
    <div className={`gate gate--${phase}`} role="dialog" aria-modal="true" aria-labelledby="gate-title">
      <div className="gate__corner gate__corner--tl t-label">{meta.artist}</div>
      <div className="gate__corner gate__corner--tr t-label">NYC — {meta.year}</div>

      <div className="gate__light" aria-hidden="true">
        <div className="gate__point" />
        <div className="gate__blades" />
      </div>

      <div className="gate__center">
        <h1 id="gate-title" className="gate__title">{meta.title}</h1>
        <p className="t-label gate__medium">{meta.medium}</p>
        <p className="gate__prompt t-accent">{threshold.prompt}</p>
        <div className="gate__actions">
          <button className="gate__btn gate__btn--primary" onClick={() => enter(true)}>
            <span className="gate__btn-dot" aria-hidden="true" />
            {threshold.withSound}
          </button>
          <button className="gate__btn" onClick={() => enter(false)}>
            {threshold.inSilence}
          </button>
        </div>
        <p className="t-label gate__hint">{threshold.hint}</p>
      </div>

      <div className="gate__corner gate__corner--bl t-label">{meta.programShort}</div>
      <div className="gate__corner gate__corner--br t-label">00 / 06</div>
    </div>
  );
}
