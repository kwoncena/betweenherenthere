/**
 * SOUND ARCHIVE — every recording, listenable one at a time.
 * While a recording plays, the site's scroll-reactive soundtrack steps aside
 * (like lifting the needle off the other turntable), then comes back after.
 */
import { useEffect, useRef, useState } from 'react';
import { AudioEngine } from '../../engine/AudioEngine';
import { experience } from '../../engine/store';

interface Recording {
  src: string;
  title: string;
  note: string;
}

const fmt = (s: number) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '–:––');

export function SoundArchive({ recordings }: { recordings: Recording[] }) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState<number | null>(null);
  const [time, setTime] = useState({ t: 0, d: 0 });

  const restoreSoundtrack = () => AudioEngine.setEnabled(experience.get().sound);

  useEffect(() => () => {
    audio.current?.pause();
    restoreSoundtrack();
  }, []);

  const toggle = (i: number) => {
    if (playing === i) {
      audio.current?.pause();
      setPlaying(null);
      restoreSoundtrack();
      return;
    }
    audio.current?.pause();
    const a = new Audio(recordings[i].src);
    audio.current = a;
    a.ontimeupdate = () => setTime({ t: a.currentTime, d: a.duration });
    a.onended = () => {
      setPlaying(null);
      restoreSoundtrack();
    };
    AudioEngine.setEnabled(false);
    void a.play().catch(() => setPlaying(null));
    setPlaying(i);
    setTime({ t: 0, d: 0 });
  };

  return (
    <ol className="sounds">
      {recordings.map((r, i) => {
        const on = playing === i;
        return (
          <li key={r.src} className={on ? 'is-on' : ''}>
            <button onClick={() => toggle(i)} aria-pressed={on} aria-label={`${on ? 'Pause' : 'Play'} ${r.title}`}>
              <span className="sounds__icon" aria-hidden="true">{on ? '❚❚' : '▶'}</span>
              <span className="t-label t-dim">{String(i + 1).padStart(2, '0')}</span>
              <span className="sounds__title">{r.title}</span>
              <span className="t-label t-dim sounds__note">{r.note}</span>
              <span className="t-label t-dim sounds__time">{on ? `${fmt(time.t)} / ${fmt(time.d)}` : ''}</span>
            </button>
            {on && (
              <span className="sounds__bar" aria-hidden="true">
                <span style={{ transform: `scaleX(${time.d ? time.t / time.d : 0})` }} />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
