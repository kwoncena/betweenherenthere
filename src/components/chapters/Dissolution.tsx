/**
 * 06 — DISSOLUTION  ·  Side B  ·  Reflect
 * A quiet ending. The sound fades as you descend, the room returns to darkness,
 * and the last thing you see is the same small point of light you started with.
 * The website ends where it begins.
 */
import { useRef } from 'react';
import { chapters } from '../../content/chapters';
import { dissolution } from '../../content/copy';
import { photos } from '../../content/media';
import { AudioEngine } from '../../engine/AudioEngine';
import { clamp01, useScrollFrame } from '../../engine/ScrollEngine';
import { BrochureViewer } from '../ui/BrochureViewer';
import { ChapterLayout, TrackHeader } from '../ui/ChapterLayout';
import { goTo } from '../global/navigation';
import './chapters.css';

const chapter = chapters[5];

export function Dissolution() {
  const root = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLDivElement>(null);

  useScrollFrame(() => {
    const el = root.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    // 0 when the chapter starts, 1 when its end reaches the bottom of the screen.
    const t = clamp01(-r.top / Math.max(1, r.height - window.innerHeight));
    const inView = r.top < window.innerHeight && r.bottom > 0;
    AudioEngine.setFade(inView ? 1 - t * 0.85 : 1);
    if (image.current) image.current.style.opacity = String(1 - t * 0.9);
  });

  return (
    <ChapterLayout chapter={chapter} tone="void" previousTone="silver" className="dissolution">
      <div ref={root}>
        <TrackHeader chapter={chapter} kicker={dissolution.kicker} />

        <div className="wrap dissolution__head">
          <h2 className="t-display t-accent dissolution__title">{dissolution.title}</h2>
          <p className="t-dim">{dissolution.body}</p>
        </div>

        <div ref={image} className="dissolution__image">
          <img src={photos.particles.src} alt={photos.particles.alt} loading="lazy" />
        </div>

        <p className="wrap t-title dissolution__closing">{dissolution.closing}</p>

        <div id="publication" className="wrap grid dissolution__publication">
          <div className="dissolution__pub-text">
            <p className="t-label t-dim">Publication</p>
            <h3 className="t-title">{dissolution.brochureTitle}</h3>
            <p className="t-dim">{dissolution.brochureBody}</p>
          </div>
          <BrochureViewer passages={dissolution.brochurePassages} />
        </div>

        <div className="dissolution__end">
          <div className="dissolution__point" aria-hidden="true" />
          <nav className="dissolution__actions" aria-label="Ending">
            <button onClick={() => goTo('publication')}>{dissolution.publication}</button>
            <button onClick={() => goTo('archive')}>{dissolution.archive}</button>
            <button onClick={() => goTo('top')}>{dissolution.restart}</button>
          </nav>
          <p className="t-label t-dim">End of record</p>
        </div>
      </div>
    </ChapterLayout>
  );
}
