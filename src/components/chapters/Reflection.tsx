/**
 * 03 — REFLECTION  ·  Side A  ·  Observe
 * The convex mirror, and the person standing in front of it.
 * Asymmetry on purpose: the reflection is never a perfect copy.
 */
import { chapters } from '../../content/chapters';
import { reflection } from '../../content/copy';
import { photos } from '../../content/media';
import { ChapterLayout, FigureCaption, TrackHeader } from '../ui/ChapterLayout';
import { RadialReveal } from '../ui/RadialReveal';
import { ReflectionCanvas } from '../ui/ReflectionCanvas';
import './chapters.css';

const chapter = chapters[2];

export function Reflection() {
  return (
    <ChapterLayout chapter={chapter} tone="cobalt" previousTone="depth" className="reflection">
      <TrackHeader chapter={chapter} kicker={reflection.kicker} />
      <h2 className="wrap t-headline t-accent reflection__title">{reflection.title}</h2>

      <p className="wrap t-body t-dim reflection__lead">{reflection.lead}</p>

      <ReflectionCanvas
        instruction={reflection.instruction}
        instructionTouch={reflection.instructionTouch}
        hereLabel={reflection.hereLabel}
        thereLabel={reflection.thereLabel}
        observerLabel={reflection.observerLabel}
      />

      <div className="wrap grid reflection__people">
        <figure className="reflection__fig reflection__fig--main">
          <RadialReveal photo={photos.portraitGlasses} sizes="(max-width: 760px) 100vw, 60vw" />
          <FigureCaption title={photos.portraitGlasses.file} meta={photos.portraitGlasses.caption} />
        </figure>
        <div className="reflection__side">
          <p className="t-accent reflection__poem">{reflection.poem}</p>
          {reflection.body.map((p) => (
            <p key={p.slice(0, 20)} className="t-body t-dim">{p}</p>
          ))}
        </div>
        <figure className="reflection__fig reflection__fig--b">
          <RadialReveal photo={photos.portraitMirror} sizes="(max-width: 760px) 100vw, 40vw" />
          <FigureCaption title={photos.portraitMirror.file} meta={photos.portraitMirror.caption} />
        </figure>
        <figure className="reflection__fig reflection__fig--c">
          <RadialReveal photo={photos.selfInMirror} sizes="(max-width: 760px) 100vw, 34vw" />
          <FigureCaption title={photos.selfInMirror.file} meta={photos.selfInMirror.caption} />
        </figure>
      </div>
    </ChapterLayout>
  );
}
