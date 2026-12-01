/**
 * 04 — REFRACTION  ·  Side B  ·  Investigate
 * Stepping out of the dark room into the artist's studio: lighter, editorial.
 * The mood board becomes a research artifact, not a wall of Pinterest images.
 */
import { chapters } from '../../content/chapters';
import { constellation, refraction } from '../../content/copy';
import { photos, research } from '../../content/media';
import { ChapterLayout, FigureCaption, TrackHeader } from '../ui/ChapterLayout';
import { RadialReveal } from '../ui/RadialReveal';
import { ResearchConstellation } from '../ui/ResearchConstellation';
import './chapters.css';

const chapter = chapters[3];

export function Refraction() {
  return (
    <ChapterLayout chapter={chapter} tone="mist" previousTone="cobalt" className="refraction">
      <TrackHeader chapter={chapter} kicker={refraction.kicker} />

      <div className="wrap grid refraction__intro">
        <h2 className="t-display refraction__title">{refraction.title}</h2>
        <p className="t-accent refraction__question">{refraction.question}</p>
        <div className="refraction__lede">
          <p className="t-body">{refraction.statementExcerpt}</p>
          <p className="t-body t-dim">{refraction.intro}</p>
        </div>
      </div>

      <figure className="wrap refraction__constellation">
        <ResearchConstellation image={research.collage} spots={constellation}
          alt="Cara's original mood board: a cloud of reference images showing halos, water ripples, liquid chrome, light installations, ice landscapes and iridescent light." />
        <FigureCaption fig={refraction.figure} title="Original mood board" meta={refraction.figureMeta} />
      </figure>

      <div className="wrap grid refraction__questions">
        <div className="refraction__qlist">
          <p className="t-label t-dim">Questions the work asks</p>
          <ol>
            {refraction.questions.map((q) => (
              <li key={q} className="t-title">{q}</li>
            ))}
          </ol>
        </div>
        <figure className="refraction__star">
          <RadialReveal photo={photos.star} sizes="(max-width: 760px) 100vw, 40vw" />
          <FigureCaption fig="Fig. 002" title={photos.star.file} meta={photos.star.caption} />
        </figure>
      </div>

      <figure className="wrap refraction__board">
        <img src={research.directionBoard} loading="lazy"
          alt="Project direction board: keywords (projection, mirror, motion, light, reflection; iridescent, watery, celestial, crystalline), a colour strip from navy to iridescent silver, installation and reflection photos, visual language studies, and notes on interaction and audio." />
        <FigureCaption fig="Fig. 003" title={refraction.directionTitle} meta="Iridescent Projection Mood Board.png">
          {refraction.directionBody}
        </FigureCaption>
      </figure>
    </ChapterLayout>
  );
}
