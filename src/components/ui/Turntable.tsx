/**
 * TURNTABLE — the rotating visual disc at the heart of Propagation.
 *
 * It layers three things, like the fan, the brochure and a record at once:
 *   1. Cara's TouchDesigner loop (the actual image made for the fan)
 *   2. record grooves
 *   3. four "blades" that pull apart into fragments when you scroll fast
 *
 * Scroll down → it turns forward. Scroll up → it turns back.
 * Fast → blur, fragmentation, scratched audio. Still → it settles.
 */
import { useRef, useState } from 'react';
import type { Photo } from '../../content/media';
import { AudioEngine } from '../../engine/AudioEngine';
import { useScrollFrame } from '../../engine/ScrollEngine';
import { experience } from '../../engine/store';
import { Waveform } from './Waveform';
import './Turntable.css';

interface Props {
  video: { src: string; poster: string };
  fallback: Photo;
  trackNumber: string;
  trackName: string;
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function Turntable({ video, fallback, trackNumber, trackName }: Props) {
  const disc = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const time = useRef<HTMLSpanElement>(null);
  const rev = useRef<HTMLSpanElement>(null);
  const fwd = useRef<HTMLSpanElement>(null);
  const angle = useRef(0);
  const spin = useRef(0);
  const head = useRef(0);
  const [videoFailed, setVideoFailed] = useState(false);

  useScrollFrame((f) => {
    const el = disc.current;
    if (!el) return;
    const reduced = experience.get().reducedMotion;
    const level = AudioEngine.level();

    // Turntable physics: scrolling adds spin, which slowly returns to a resting 33⅓ rpm feel.
    const resting = reduced ? 0 : 0.045;
    spin.current += (f.velocity * 0.9 - spin.current) * 0.12;
    angle.current += (resting + spin.current) * f.dt * (reduced ? 0 : 1);

    const energy = reduced ? 0 : f.energy;
    el.style.setProperty('--angle', `${angle.current}deg`);
    el.style.setProperty('--energy', energy.toFixed(3));
    el.style.setProperty('--level', level.toFixed(3));

    if (vid.current && !vid.current.paused) {
      vid.current.playbackRate = Math.min(4, 1 + energy * 3);
    }

    const tc = AudioEngine.timecode();
    if (tc.duration) {
      head.current = tc.position / tc.duration;
      if (time.current) time.current.textContent = `${fmt(tc.position)} / ${fmt(tc.duration)}`;
    } else {
      head.current = (head.current + (f.dt / 30000) * (1 + energy * 2) * f.direction + 1) % 1;
      if (time.current) time.current.textContent = `${fmt(head.current * 30)} / 0:30`;
    }
    const backwards = f.velocity < -0.35;
    const forwards = f.velocity > 0.35;
    rev.current?.classList.toggle('is-on', backwards);
    fwd.current?.classList.toggle('is-on', forwards);
  });

  return (
    <div className="turntable">
      <div ref={disc} className="turntable__disc" aria-hidden="true">
        <span className="turntable__needle" />
        <div className="turntable__platter">
          {!videoFailed ? (
            <video ref={vid} className="turntable__media" src={video.src} poster={video.poster} autoPlay muted loop playsInline
              onError={() => setVideoFailed(true)} />
          ) : (
            <img className="turntable__media" src={fallback.src} alt="" />
          )}
          <div className="turntable__blades" />
          <div className="turntable__grooves" />
          <div className="turntable__label">
            <svg viewBox="0 0 100 100">
              <defs>
                <path id="tt-ring" d="M50,50 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0" />
              </defs>
              <text>
                <textPath href="#tt-ring">BETWEEN HERE &amp; THERE · SIDE A · PROPAGATION ·</textPath>
              </text>
              <circle cx="50" cy="50" r="3" />
            </svg>
          </div>
        </div>
      </div>

      <div className="turntable__deck">
        <div className="turntable__track">
          <span className="t-label">{trackNumber} / {trackName}</span>
          <span ref={time} className="t-label t-dim">0:00 / 0:30</span>
        </div>
        <Waveform playhead={() => head.current} className="turntable__wave" />
        <div className="turntable__dir t-label">
          <span ref={rev}>← Reverse</span>
          <span className="t-dim">Scroll-controlled audiovisual timeline</span>
          <span ref={fwd}>Forward →</span>
        </div>
      </div>
    </div>
  );
}
