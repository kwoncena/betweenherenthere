/**
 * 01 — EMERGENCE  ·  Side A  ·  Encounter
 * Introduce the finished artwork before explaining how it works.
 * Minimal text, cinematic scale, a lot of darkness.
 */
import { chapters } from '../../content/chapters';
import { emergence, meta, statement } from '../../content/copy';
import { photos, videos } from '../../content/media';
import { ChapterLayout, FigureCaption } from '../ui/ChapterLayout';
import { RadialReveal } from '../ui/RadialReveal';
import './chapters.css';

const chapter = chapters[0];

export function Emergence() {
  return (
    <ChapterLayout chapter={chapter} tone="void" className="emergence">
      <div className="emergence__hero">
        <RadialReveal photo={photos.burst} className="emergence__image" eager />
        <div className="emergence__shade" aria-hidden="true" />
        <div className="emergence__overlay wrap">
          <p className="t-label">{emergence.kicker}</p>
          <h2 className="t-display emergence__title">
            {emergence.titleA}
            <br />
            <span className="t-accent emergence__title-b">{emergence.titleB}</span>
          </h2>
          <p className="emergence__subtitle">{statement.subtitle}</p>
          <dl className="emergence__meta">
            <div><dt className="t-label t-dim">Interactive installation</dt><dd>{meta.materials}</dd></div>
            <div><dt className="t-label t-dim">Parsons BFA thesis</dt><dd>{meta.city}, {meta.year}</dd></div>
            <div><dt className="t-label t-dim">Exhibited</dt><dd>{meta.exhibitionDates}</dd></div>
          </dl>
        </div>
        <p className="emergence__scroll t-label">
          <span aria-hidden="true" className="emergence__scroll-line" />
          {emergence.scroll}
        </p>
      </div>

      <div className="wrap grid emergence__intro">
        <p className="t-title emergence__lede">{emergence.intro}</p>
        <div className="emergence__question">
          <p className="t-label t-dim">Research question</p>
          <p className="t-accent emergence__q">{emergence.question}</p>
          <p className="t-dim t-body">{emergence.description}</p>
        </div>
      </div>

      <div className="wrap grid emergence__pair">
        <figure className="emergence__fig emergence__fig--a">
          <RadialReveal photo={photos.blades} sizes="(max-width: 760px) 100vw, 58vw" />
          <FigureCaption fig="Fig. 001" title={photos.blades.file} meta={photos.blades.caption} />
        </figure>
        <figure className="emergence__fig emergence__fig--b">
          <video src={videos.installation.src} poster={videos.installation.poster} autoPlay muted loop playsInline
            aria-label="Installation footage: star-shaped light spinning on the wall, with its reflection in a convex mirror." />
          <FigureCaption fig="Fig. 002" title={videos.installation.label} meta={videos.installation.note} />
        </figure>
      </div>
    </ChapterLayout>
  );
}
