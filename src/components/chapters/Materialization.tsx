/**
 * 05 — MATERIALIZATION  ·  Side B  ·  Understand
 * The calmest chapter, so people can actually read the process.
 * The messy development photos stay in: they're part of the story.
 */
import { chapters } from '../../content/chapters';
import { materialization, meta } from '../../content/copy';
import { photos, research, videos, type Photo } from '../../content/media';
import { ChapterLayout, FigureCaption, TrackHeader } from '../ui/ChapterLayout';
import { InstallationToggle } from '../ui/InstallationToggle';
import { TechnicalDiagram } from '../ui/TechnicalDiagram';
import './chapters.css';

const chapter = chapters[4];

type Media = { kind: 'photo'; photo: Photo } | { kind: 'video'; src: string; poster: string; label: string } | { kind: 'still'; src: string; label: string };

const phaseMedia: Media[][] = [
  [
    { kind: 'video', src: videos.tdForms.src, poster: videos.tdForms.poster, label: videos.tdForms.label },
    { kind: 'still', src: research.tdStar, label: 'TouchDesigner — star study' },
    { kind: 'still', src: research.tdLoops, label: 'TouchDesigner — loops study' },
  ],
  [{ kind: 'photo', photo: photos.fanDetail }, { kind: 'photo', photo: photos.fanSpinning }],
  [{ kind: 'photo', photo: photos.setup }, { kind: 'photo', photo: photos.tape }, { kind: 'photo', photo: photos.tapeDetail }],
  [{ kind: 'photo', photo: photos.fanDark }, { kind: 'photo', photo: photos.fanSpinning2 }],
  [{ kind: 'photo', photo: photos.rose }],
];

export function Materialization() {
  return (
    <ChapterLayout chapter={chapter} tone="silver" previousTone="mist" className="materialization">
      <TrackHeader chapter={chapter} kicker={materialization.kicker} />

      <div className="wrap grid materialization__intro">
        <h2 className="t-headline">{materialization.title}</h2>
        <div className="materialization__intro-text">
          <p className="t-body">{materialization.intro}</p>
          <p className="t-body t-dim">{materialization.introProcess}</p>
        </div>
      </div>

      <div className="wrap materialization__toggle">
        <InstallationToggle off={photos.fanOff} on={photos.disc} title={materialization.toggleTitle}
          offText={materialization.toggleOff} onText={materialization.toggleOn} />
      </div>

      <section className="wrap materialization__block" aria-labelledby="anatomy">
        <p id="anatomy" className="t-label materialization__h">Fig. 004 — Installation anatomy / System</p>
        <TechnicalDiagram steps={materialization.system} />
      </section>

      <section className="materialization__block" aria-labelledby="timeline">
        <p id="timeline" className="wrap t-label materialization__h">Development timeline</p>
        <ol className="timeline">
          {materialization.timeline.map((t, i) => (
            <li key={t.phase} className="timeline__item">
              <div className="timeline__head">
                <span className="t-label">{t.phase}</span>
                <h3 className="t-title">{t.title}</h3>
                <p className="t-dim">{t.text}</p>
              </div>
              <div className={`timeline__media timeline__media--${phaseMedia[i].length}`}>
                {phaseMedia[i].map((m, j) => (
                  <figure key={j}>
                    {m.kind === 'photo' && <img src={m.photo.srcSmall} alt={m.photo.alt} loading="lazy" className={m.photo.orientation} />}
                    {m.kind === 'video' && <video src={m.src} poster={m.poster} autoPlay muted loop playsInline aria-label={m.label} className="is-circle" />}
                    {m.kind === 'still' && <img src={m.src} alt={m.label} loading="lazy" />}
                    <FigureCaption title={m.kind === 'photo' ? m.photo.file : m.label} />
                  </figure>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap grid materialization__tools" aria-label="Tools and technologies">
        <div>
          <p className="t-label t-dim">Installation</p>
          <ul>{materialization.tools.installation.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div>
          <p className="t-label t-dim">This website</p>
          <ul>{materialization.tools.website.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div>
          <p className="t-label t-dim">Exhibition</p>
          <ul>
            <li>{meta.exhibition}</li>
            <li>{meta.exhibitionDates}</li>
            <li>{meta.exhibitionVenue}</li>
          </ul>
        </div>
      </section>
    </ChapterLayout>
  );
}
